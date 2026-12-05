package es.yosoylisto.app;

import android.app.Activity;
import android.content.Intent;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;

import androidx.annotation.NonNull;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.gms.ads.rewarded.ServerSideVerificationOptions;
import com.google.android.ump.ConsentDebugSettings;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;

import org.json.JSONObject;

import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Anuncios de AdMob para la web del juego (window.YSLAds).
 * - Primero el consentimiento (UMP, obligatorio en la UE); sin él no se pide ningún anuncio.
 * - Con recompensa: la web pide un vale al servidor y lo pasa aquí; AdMob avisa al servidor (SSV) y este da las monedas.
 * - A pantalla completa: la web decide cuándo; aquí además hay un mínimo de 3 minutos entre dos.
 * El resultado vuelve a la web con window.YSLAdsCallback(tipo, resultado).
 */
final class AdsBridge {
    private static final String REWARDED_ID = BuildConfig.DEBUG ? "ca-app-pub-3940256099942544/5224354917" : "ca-app-pub-4939350623141875/5425779461";
    private static final String INTERSTITIAL_ID = BuildConfig.DEBUG ? "ca-app-pub-3940256099942544/1033173712" : "ca-app-pub-4939350623141875/7387270383";
    private static final long INTERSTITIAL_GAP_MS = 3 * 60_000L;

    private final Activity activity;
    private final WebView web;
    private final Handler main = new Handler(Looper.getMainLooper());
    private final AtomicBoolean started = new AtomicBoolean(false);
    private ConsentInformation consent;
    private volatile boolean ready = false;
    private RewardedAd rewarded;
    private InterstitialAd interstitial;
    private boolean loadingRewarded = false;
    private boolean loadingInterstitial = false;
    private long lastInterstitial = -INTERSTITIAL_GAP_MS;

    AdsBridge(Activity activity, WebView web) {
        this.activity = activity;
        this.web = web;
    }

    /** Pide el consentimiento (si hace falta) y arranca AdMob. Llamar en onCreate. */
    void start() {
        consent = UserMessagingPlatform.getConsentInformation(activity);
        ConsentRequestParameters.Builder params = new ConsentRequestParameters.Builder();
        if (BuildConfig.DEBUG) {
            params.setConsentDebugSettings(new ConsentDebugSettings.Builder(activity)
                    .setDebugGeography(ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_EEA).build());
        }
        consent.requestConsentInfoUpdate(activity, params.build(),
                () -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity, formError -> initAds()),
                requestError -> initAds());
        // Si ya había consentimiento de otra vez, no hace falta esperar.
        if (consent.canRequestAds()) initAds();
    }

    private void initAds() {
        if (!consent.canRequestAds() || !started.compareAndSet(false, true)) return;
        new Thread(() -> MobileAds.initialize(activity, status -> main.post(() -> {
            ready = true;
            loadRewarded();
            loadInterstitial();
        }))).start();
    }

    private void loadRewarded() {
        if (!ready || rewarded != null || loadingRewarded) return;
        loadingRewarded = true;
        RewardedAd.load(activity, REWARDED_ID, new AdRequest.Builder().build(), new RewardedAdLoadCallback() {
            @Override
            public void onAdLoaded(@NonNull RewardedAd ad) {
                loadingRewarded = false;
                rewarded = ad;
            }

            @Override
            public void onAdFailedToLoad(@NonNull LoadAdError error) {
                loadingRewarded = false;
                rewarded = null;
                main.postDelayed(AdsBridge.this::loadRewarded, 60_000);
            }
        });
    }

    private void loadInterstitial() {
        if (!ready || interstitial != null || loadingInterstitial) return;
        loadingInterstitial = true;
        InterstitialAd.load(activity, INTERSTITIAL_ID, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override
            public void onAdLoaded(@NonNull InterstitialAd ad) {
                loadingInterstitial = false;
                interstitial = ad;
            }

            @Override
            public void onAdFailedToLoad(@NonNull LoadAdError error) {
                loadingInterstitial = false;
                interstitial = null;
                main.postDelayed(AdsBridge.this::loadInterstitial, 120_000);
            }
        });
    }

    private void callback(String kind, String result) {
        main.post(() -> web.evaluateJavascript("window.YSLAdsCallback&&window.YSLAdsCallback(" + JSONObject.quote(kind) + "," + JSONObject.quote(result) + ")", null));
    }

    // ---------- Lo que ve la web ----------

    @JavascriptInterface
    public boolean available() {
        return ready && consent != null && consent.canRequestAds();
    }

    @JavascriptInterface
    public void showRewarded(String playerId, String nonce) {
        main.post(() -> {
            RewardedAd ad = rewarded;
            if (ad == null) {
                callback("rewarded", "unavailable");
                loadRewarded();
                return;
            }
            rewarded = null;
            final boolean[] earned = {false};
            ad.setServerSideVerificationOptions(new ServerSideVerificationOptions.Builder()
                    .setUserId(playerId).setCustomData(nonce).build());
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override
                public void onAdDismissedFullScreenContent() {
                    callback("rewarded", earned[0] ? "earned" : "closed");
                    loadRewarded();
                }

                @Override
                public void onAdFailedToShowFullScreenContent(@NonNull AdError error) {
                    callback("rewarded", "unavailable");
                    loadRewarded();
                }
            });
            ad.show(activity, reward -> earned[0] = true);
        });
    }

    @JavascriptInterface
    public void showInterstitial() {
        main.post(() -> {
            InterstitialAd ad = interstitial;
            long now = SystemClock.elapsedRealtime();
            if (ad == null || now - lastInterstitial < INTERSTITIAL_GAP_MS) {
                callback("interstitial", "skipped");
                loadInterstitial();
                return;
            }
            interstitial = null;
            lastInterstitial = now;
            ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                @Override
                public void onAdDismissedFullScreenContent() {
                    callback("interstitial", "closed");
                    loadInterstitial();
                }

                @Override
                public void onAdFailedToShowFullScreenContent(@NonNull AdError error) {
                    callback("interstitial", "skipped");
                    loadInterstitial();
                }
            });
            ad.show(activity);
        });
    }

    /** «Compartir» nativo de Android (WhatsApp, Telegram…): la WebView no tiene navigator.share. */
    @JavascriptInterface
    public void share(String text, String title) {
        main.post(() -> {
            Intent send = new Intent(Intent.ACTION_SEND);
            send.setType("text/plain");
            send.putExtra(Intent.EXTRA_TEXT, text == null ? "" : text);
            try {
                activity.startActivity(Intent.createChooser(send, title == null ? "Compartir" : title));
            } catch (Exception ignored) {
                // sin apps para compartir
            }
        });
    }

    /** Ventana oficial de valoración de Google Play (Google decide si se muestra; sin respuesta a la web). */
    @JavascriptInterface
    public void requestReview() {
        main.post(() -> {
            ReviewManager manager = ReviewManagerFactory.create(activity);
            manager.requestReviewFlow().addOnCompleteListener(task -> {
                if (!task.isSuccessful() || activity.isFinishing()) return;
                ReviewInfo info = task.getResult();
                manager.launchReviewFlow(activity, info);
            });
        });
    }

    @JavascriptInterface
    public boolean privacyOptionsRequired() {
        return consent != null && consent.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED;
    }

    @JavascriptInterface
    public void privacyOptions() {
        main.post(() -> UserMessagingPlatform.showPrivacyOptionsForm(activity, error -> {
            if (consent.canRequestAds()) initAds();
        }));
    }
}

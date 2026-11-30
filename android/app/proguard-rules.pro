# Los métodos que llama la web (window.YSLAds, etc.) no se pueden renombrar ni quitar.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keepattributes JavascriptInterface

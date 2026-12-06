"""Genera posts.json, plan.json y las imágenes de la campaña de grupos de Facebook.

Uso: python3 marketing/fb-grupos/build.py
"""
import json, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
FONT_DIR = os.environ.get('FONT_DIR', '/home/claude/fonts')
BLACK = os.path.join(FONT_DIR, 'Nunito-Black.ttf')
XBOLD = os.path.join(FONT_DIR, 'Nunito-ExtraBold.ttf')

# ---------------------------------------------------------------- contenido
# a = respuesta correcta (no se publica; sirve para contestar comentarios)
GENERAL = [
    ("¿Cuál es el océano más grande del mundo?", ["Atlántico", "Índico", "Pacífico", "Ártico"], "C", "El Pacífico: más grande que toda la tierra firme junta"),
    ("¿Cuál es el planeta más grande del sistema solar?", ["Saturno", "Júpiter", "Neptuno", "Urano"], "B", "Júpiter: caben más de 1.300 Tierras dentro"),
    ("¿Quién escribió «Cien años de soledad»?", ["Vargas Llosa", "Borges", "García Márquez", "Neruda"], "C", "Gabriel García Márquez, en 1967"),
    ("¿Cuál es el país más grande del mundo?", ["Canadá", "China", "Estados Unidos", "Rusia"], "D", "Rusia: más de 17 millones de km²"),
    ("¿En qué año cayó el Muro de Berlín?", ["1987", "1989", "1991", "1993"], "B", "El 9 de noviembre de 1989"),
    ("¿Cuál es el metal más abundante en la corteza terrestre?", ["Hierro", "Aluminio", "Cobre", "Oro"], "B", "El aluminio, alrededor del 8 %"),
    ("¿Cuál es el animal terrestre más rápido?", ["León", "Gacela", "Guepardo", "Caballo"], "C", "El guepardo: más de 100 km/h en carrera corta"),
    ("¿Cuál es la capital de Canadá?", ["Toronto", "Montreal", "Ottawa", "Vancouver"], "C", "Ottawa, aunque Toronto sea más grande"),
    ("¿Quién ganó dos Premios Nobel en dos ciencias distintas?", ["Marie Curie", "Albert Einstein", "Isaac Newton", "Louis Pasteur"], "A", "Marie Curie: Física (1903) y Química (1911)"),
    ("¿Qué idioma tiene más hablantes nativos?", ["Inglés", "Español", "Chino mandarín", "Hindi"], "C", "El chino mandarín; el español va segundo"),
    ("¿En qué país está Machu Picchu?", ["Bolivia", "Perú", "Ecuador", "Chile"], "B", "En Perú, en la región de Cusco"),
    ("¿Qué gas absorben las plantas para la fotosíntesis?", ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Helio"], "C", "El CO₂, y a cambio sueltan oxígeno"),
    ("¿Quién pintó «La noche estrellada»?", ["Van Gogh", "Monet", "Picasso", "Dalí"], "A", "Vincent van Gogh, en 1889"),
    ("¿Qué elemento químico tiene el símbolo «Au»?", ["Plata", "Oro", "Argón", "Aluminio"], "B", "El oro, del latín «aurum»"),
    ("¿Dónde se celebraron los Juegos Olímpicos de 1992?", ["Madrid", "Sevilla", "Barcelona", "Atlanta"], "C", "Barcelona, con Cobi de mascota"),
]

EGB = [
    ("Solo los de EGB aciertan las 3 📺", [
        ("¿Cómo se llamaba la mascota de Barcelona 92?", "Cobi"),
        ("¿Y la de la Expo de Sevilla 92?", "Curro"),
        ("¿Qué erizo rosa vivía en Barrio Sésamo?", "Espinete")]),
    ("¿Te acuerdas o ya no? 🤔", [
        ("¿Cuántas pesetas era un «duro»?", "5"),
        ("¿Cómo se llamaba el perro de Heidi?", "Niebla"),
        ("¿Quién presentaba «La bola de cristal»?", "Alaska")]),
    ("Prueba de memoria ochentera 🎈", [
        ("¿Cómo se llamaba el amigo de la abeja Maya?", "Willy"),
        ("¿Quién era el malo de Mazinger Z?", "El Doctor Infierno"),
        ("¿Cómo se llamaban los payasos de la tele?", "Gaby, Fofó y Miliki")]),
    ("Si sacas las 3, eres de los nuestros 🍄", [
        ("¿Cómo se llamaba la mujer de David el Gnomo?", "Lisa"),
        ("¿Quién creó el «Un, dos, tres»?", "Chicho Ibáñez Serrador"),
        ("¿En qué año fue el Mundial de España?", "1982")]),
    ("Cosas que solo entiende la EGB 📼", [
        ("¿Para qué servía un boli BIC con una cinta de casete?", "Para rebobinarla"),
        ("¿Cómo se llamaba el coche que hablaba en «El coche fantástico»?", "KITT"),
        ("¿Cómo se llamaba el zorro amigo de David el Gnomo?", "Swift")]),
    ("Volvemos a los 80 ⏪", [
        ("¿Quién cantaba «La puerta de Alcalá»?", "Ana Belén y Víctor Manuel"),
        ("¿Quién decía «¡Hasta luego, Lucas!»?", "Chiquito de la Calzada"),
        ("¿Qué grupo cantaba «Hijo de la Luna»?", "Mecano")]),
    ("Nivel: verano del 81 ☀️", [
        ("¿En qué serie salía Chanquete?", "Verano azul"),
        ("¿Cómo se llamaba el barco de Chanquete?", "La Dorada"),
        ("¿Quién cantó «Eres tú» en Eurovisión 1973?", "Mocedades")]),
    ("Último reto para nostálgicos 🕹️", [
        ("¿Qué moneda tenía un agujero en el centro?", "La de 25 pesetas"),
        ("¿Qué juego de piezas que caen había en todas las maquinitas?", "Tetris"),
        ("¿Cómo se llamaba el «hombrecito» de Nintendo con bigote?", "Mario")]),
]

EXPAT = [
    ("¿Cuánto os acordáis de España? 🇪🇸", [
        ("¿Cuál es el pico más alto de España?", "El Teide"),
        ("¿En qué ciudad está la Sagrada Familia?", "Barcelona"),
        ("¿Cuántas provincias tiene España?", "50")]),
    ("Fiestas de casa 🎉", [
        ("¿Qué se celebra en Pamplona en julio?", "San Fermín"),
        ("¿De dónde es típico el pulpo a feira?", "Galicia"),
        ("¿Qué ciudad es famosa por las Fallas?", "Valencia")]),
    ("Geografía de casa 🗺️", [
        ("¿Cuáles son las dos ciudades autónomas?", "Ceuta y Melilla"),
        ("¿Qué río pasa por Sevilla?", "El Guadalquivir"),
        ("¿En qué comunidad está Toledo?", "Castilla-La Mancha")]),
    ("Que ya llega la Nochevieja 🍇", [
        ("¿Cuántas uvas se comen con las campanadas?", "12"),
        ("¿Desde qué plaza de Madrid se dan las campanadas?", "La Puerta del Sol"),
        ("¿Qué día llegan los Reyes Magos?", "El 6 de enero")]),
    ("Navidad a la española 🎄", [
        ("¿Qué día es el sorteo del Gordo de Navidad?", "El 22 de diciembre"),
        ("¿De qué pueblo es famoso el turrón?", "Jijona"),
        ("¿En qué ciudad está la Mezquita-Catedral?", "Córdoba")]),
    ("Islas y museos 🏝️", [
        ("¿Cuál es la isla más grande de Baleares?", "Mallorca"),
        ("¿Y la más grande de Canarias?", "Tenerife"),
        ("¿En qué museo están «Las Meninas»?", "El Prado")]),
    ("Último reto para los de fuera 🧳", [
        ("¿Quién escribió el Quijote?", "Cervantes"),
        ("¿Quién diseñó el Parque Güell?", "Gaudí"),
        ("¿Qué ciudad tiene un famoso acueducto romano?", "Segovia")]),
]

PROMO_LINES = [
    "📲 Retos así salen cada día en Yo Soy Listo, el juego de preguntas que estamos haciendo 😉",
    "🧠 Si te quedas con ganas de más, búscanos: Yo Soy Listo",
    "🎮 Sale de nuestro juego de preguntas, Yo Soy Listo. ¿Te atreves con el reto de hoy?",
]

# ---------------------------------------------------------------- grupos
TRIVIA = [
    {"id": "935610956129331", "name": "Reto Mental: Trivia y Cultura General", "promo": True},
    {"id": "2407807889539942", "name": "Cultura General y de todo un poco", "promo": False},
    {"id": "995477740553933", "name": "Fanaticos del Saber y Ganar", "promo": True},
    {"id": "1291901662971506", "name": "SABER Y GANAR ESPAÑA", "promo": True},
    {"id": "1406225373532857", "name": "Datos y preguntas de cultura general", "promo": True},
]
EGB_GROUPS = [
    {"id": "253030792733508", "name": "Yo estuve en EGB", "promo": False},
    {"id": "amigosdelaegb", "name": "Amigos de la EGB", "promo": False},
]
EXPAT_GROUPS = [
    {"id": "1441075612844015", "name": "Españoles en Francia..", "promo": True},
    {"id": "2103278223420353", "name": "Españoles y españolas en Suiza", "promo": True},
    {"id": "1174758089983481", "name": "Españoles en alemania", "promo": True},
    {"id": "450586295313092", "name": "Españoles en Londres", "promo": False},
    {"id": "2141091846123594", "name": "Españoles por holanda", "promo": True},
    {"id": "159579064641", "name": "Españoles que vivieron y los que aún viven en Bélgica", "promo": True},
    {"id": "234160649982370", "name": "Españoles en Amsterdam", "promo": False},
]

# ---------------------------------------------------------------- textos

def text_general(i, promo):
    q, opts, _, _ = GENERAL[i]
    hooks = ["🧠 Reto del día:", "🤔 A ver quién la sabe:", "❓ Pregunta rápida:", "🎯 Sin buscar en Google:"]
    lines = [f"{hooks[i % len(hooks)]} {q}", ""]
    lines += [f"{l}) {o}" for l, o in zip("ABCD", opts)]
    lines += ["", "Deja tu letra en los comentarios 👇"]
    if promo:
        lines += ["", PROMO_LINES[i % len(PROMO_LINES)]]
    return "\n".join(lines)


def text_trio(title, qs, promo, i, plural):
    lines = [title, ""]
    lines += [f"{n}️⃣ {q}" for n, (q, _) in zip("123", qs)]
    lines += ["", ("¿Cuántas sacáis sin mirar? Dejad vuestras respuestas 👇" if plural
                   else "¿Cuántas sacas sin mirar? Respuestas en los comentarios 👇")]
    if promo:
        lines += ["", PROMO_LINES[i % len(PROMO_LINES)]]
    return "\n".join(lines)

# ---------------------------------------------------------------- imágenes
W = H = 1080
PURPLE = (40, 18, 74)
GOLD = (255, 200, 61)
WHITE = (255, 255, 255)
LIGHT = (232, 222, 255)


def bg():
    src = Image.open(os.path.join(ROOT, 'backend/public/img/fondo-lobby.webp')).convert('RGB')
    s = max(W / src.width, H / src.height)
    src = src.resize((int(src.width * s) + 1, int(src.height * s) + 1))
    x = (src.width - W) // 2; y = (src.height - H) // 2
    im = src.crop((x, y, x + W, y + H)).filter(ImageFilter.GaussianBlur(6))
    im = ImageEnhance.Brightness(im).enhance(0.45)
    over = Image.new('RGBA', (W, H), (30, 10, 60, 120))
    im = Image.alpha_composite(im.convert('RGBA'), over)
    logo = Image.open(os.path.join(ROOT, 'backend/public/img/logo.webp')).convert('RGBA')
    lw = 300; logo = logo.resize((lw, int(logo.height * lw / logo.width)))
    im.alpha_composite(logo, ((W - lw) // 2, 30))
    return im.convert('RGB'), 30 + logo.height


def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines


def center(d, y, text, font, fill):
    d.text(((W - d.textlength(text, font=font)) / 2, y), text, font=font, fill=fill)


def footer(d):
    f = ImageFont.truetype(XBOLD, 30)
    d.rounded_rectangle((140, H - 90, W - 140, H - 30), 30, fill=(0, 0, 0, 150))
    center(d, H - 80, 'Yo Soy Listo · juego de preguntas · yosoylisto.es', f, GOLD)


def img_general(i, path):
    q, opts, _, _ = GENERAL[i]
    im, top = bg(); d = ImageDraw.Draw(im, 'RGBA')
    tag = ImageFont.truetype(BLACK, 34)
    center(d, top + 20, f'RETO DEL DÍA · {i + 1}', tag, GOLD)
    fq = ImageFont.truetype(BLACK, 58)
    lines = wrap(d, q, fq, W - 160)
    y = top + 90
    for l in lines:
        center(d, y, l, fq, WHITE); y += 70
    y += 30
    fo = ImageFont.truetype(XBOLD, 44)
    for letter, o in zip('ABCD', opts):
        d.rounded_rectangle((150, y, W - 150, y + 84), 24, fill=(255, 255, 255, 40), outline=(255, 255, 255, 120), width=3)
        d.ellipse((168, y + 14, 224, y + 70), fill=GOLD)
        d.text((196 - d.textlength(letter, font=fo) / 2, y + 14), letter, font=fo, fill=PURPLE)
        d.text((250, y + 16), o, font=fo, fill=WHITE)
        y += 104
    footer(d)
    im.convert('RGB').save(path, quality=90)


def img_trio(title, qs, tagtxt, path):
    im, top = bg(); d = ImageDraw.Draw(im, 'RGBA')
    tag = ImageFont.truetype(BLACK, 34)
    center(d, top + 20, tagtxt, tag, GOLD)
    ft = ImageFont.truetype(BLACK, 54)
    clean = ''.join(ch for ch in title if ord(ch) < 0x2000).strip()
    y = top + 80
    for l in wrap(d, clean, ft, W - 160):
        center(d, y, l, ft, WHITE); y += 66
    y += 30
    fq = ImageFont.truetype(XBOLD, 42); fn = ImageFont.truetype(BLACK, 46)
    for n, (q, _) in zip('123', qs):
        lines = wrap(d, q, fq, W - 400)
        h = 40 + 54 * len(lines)
        d.rounded_rectangle((120, y, W - 120, y + h), 26, fill=(255, 255, 255, 38), outline=(255, 255, 255, 110), width=3)
        d.ellipse((140, y + h / 2 - 34, 208, y + h / 2 + 34), fill=GOLD)
        d.text((174 - d.textlength(n, font=fn) / 2, y + h / 2 - 30), n, font=fn, fill=PURPLE)
        yy = y + 20
        for l in lines:
            d.text((236, yy), l, font=fq, fill=WHITE); yy += 54
        y += h + 24
    footer(d)
    im.convert('RGB').save(path, quality=90)

# ---------------------------------------------------------------- plan

def main():
    posts = {}
    for i in range(len(GENERAL)):
        pid = f'G{i + 1:02d}'
        img_general(i, os.path.join(HERE, 'img', pid + '.jpg'))
        posts[pid] = {"img": f'img/{pid}.jpg', "text_promo": text_general(i, True), "text_plain": text_general(i, False),
                      "answer": f'{GENERAL[i][2]}) {GENERAL[i][1]["ABCD".index(GENERAL[i][2])]} · {GENERAL[i][3]}'}
    for i, (t, qs) in enumerate(EGB):
        pid = f'E{i + 1:02d}'
        img_trio(t, qs, '¿ERES DE LA EGB?', os.path.join(HERE, 'img', pid + '.jpg'))
        posts[pid] = {"img": f'img/{pid}.jpg', "text_promo": text_trio(t, qs, True, i, False), "text_plain": text_trio(t, qs, False, i, False),
                      "answer": ' · '.join(a for _, a in qs)}
    for i, (t, qs) in enumerate(EXPAT):
        pid = f'X{i + 1:02d}'
        img_trio(t, qs, 'PARA LOS QUE VIVIMOS FUERA', os.path.join(HERE, 'img', pid + '.jpg'))
        posts[pid] = {"img": f'img/{pid}.jpg', "text_promo": text_trio(t, qs, True, i + 1, True), "text_plain": text_trio(t, qs, False, i + 1, True),
                      "answer": ' · '.join(a for _, a in qs)}

    plan = []
    e = x = 0
    for n in range(1, 16):
        day = {"day": n, "date": f'2026-12-{5 + n:02d}', "time": f'{16 + (1 + 5 * (n - 1)) // 60}:{(1 + 5 * (n - 1)) % 60:02d}', "posts": []}
        for g in (TRIVIA[(2 * n - 2) % 5], TRIVIA[(2 * n - 1) % 5]):
            day["posts"].append({"post": f'G{n:02d}', "group": g})
        if n % 2:
            day["posts"].append({"post": f'E{e + 1:02d}', "group": EGB_GROUPS[e % 2]}); e += 1
        else:
            for g in (EXPAT_GROUPS[(2 * x) % len(EXPAT_GROUPS)], EXPAT_GROUPS[(2 * x + 1) % len(EXPAT_GROUPS)]):
                day["posts"].append({"post": f'X{x + 1:02d}', "group": g})
            x += 1
        plan.append(day)

    json.dump(posts, open(os.path.join(HERE, 'posts.json'), 'w'), ensure_ascii=False, indent=1)
    json.dump(plan, open(os.path.join(HERE, 'plan.json'), 'w'), ensure_ascii=False, indent=1)
    for d in plan:
        print(d['day'], d['date'], d['time'], [(p['post'], p['group']['name'][:22]) for p in d['posts']])


if __name__ == '__main__':
    main()

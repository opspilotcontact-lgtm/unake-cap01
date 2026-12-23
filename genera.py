"""Genera index.html: los datos de cada capítulo van aquí y solo aquí. Uso: python genera.py"""
from pathlib import Path
D = 'https://github.com/opspilotcontact-lgtm/unake-cap01/releases/download/'
CAPS = [
 dict(n=1, t='¿Una qué?', min=11, seg=664, hls='v1/cap01.m3u8', mp4='cap01/unake_cap01_1080p.mp4', mb='423 MB',
  corta='Vuper lleva 412 noches intentando entrar en Unaké. Tiene media contraseña escrita en la mano y cada mañana se le olvida para qué era.',
  larga='Cada noche, Vuper reparte, fuma y acaba delante de la misma puerta. Cada noche, alguien del bar tiene un plan infalible para colarle. Y cada mañana se despierta sin acordarse de nada, con algo escrito en la mano que parece la lista de la compra.',
  salen='vuper perico palicaso cotine blancaso'),
 dict(n=2, t='Tres puntos', min=11, seg=661, hls='v2/cap02.m3u8', mp4='cap02/unake_cap02_v1_1080p.mp4', mb='624 MB',
  corta='Hay contraseña nueva y es la única que Palicaso no puede decir: callarse. Se queda en la calle, de noche y con el dinero de todos.',
  larga='Perico cambia la contraseña y Palicaso, que no se ha callado en su vida, se queda fuera con la hucha del bar en brazos. Enfrente hay una tragaperras que sí le hace caso. Por la mañana falta el dinero y todos miran a Cotine.',
  salen='palicaso perico blancaso cotine vuper'),
 dict(n=3, t='Descanse en pez', min=10, seg=653, hls='v3/cap03.m3u8', mp4='cap03/unake_cap03_v1_1080p.mp4', mb='486 MB',
  corta='Viene a cenar un señor importante y Lasslow se hace pasar por uno para salvar el bar. Le sale demasiado bien. Entonces se muere el pez.',
  larga='Mantel, vela, sopa y Lasslow aguantándose la risa delante del casero. Tiene la pajarita, tiene los modales y casi tiene el bar salvado. Pero para parecer un señor hay que renegar de un amigo, y a mitad de cena el pez deja de moverse.',
  salen='lasslow blancaso vuper pompa puky'),
 dict(n=4, t='Diez algodones', min=11, seg=717, hls='v4/cap04.m3u8', mp4='cap04/unake_cap04_v1_1080p.mp4', mb='501 MB',
  corta='La feria paga mil monchis por una tarta de mil pisos, entera. La única repostera que conocen es Cotine, que nunca ha servido nada sin probarlo.',
  larga='Cotine hace la tarta sola, de noche y sin chuparse ni un dedo. La suben a la furgo, conducen toda la noche y llegan a la feria donde empezó su historia. Todo va bien hasta que falta la guinda. Ella dice que no ha sido. A ver quién se lo cree.',
  salen='cotine vuper blancaso palicaso lasslow perico puky'),
 dict(n=5, t='No soy Puky', min=13, seg=831, hls='v5/cap05.m3u8', mp4='cap05/unake_cap05_v1_1080p.mp4', mb='286 MB',
  corta='Por fin hay concierto y por fin hay que callarse. Una clienta pone una sola condición: que no entre Puky. Y a Blancaso le toca decírselo.',
  larga='La Pompa va a cantar y en Unaké no se puede oír ni una patata. Para que no se cuele Puky hay cartel, contraseña y hasta camisetas. El problema es que esa noche se empieza a caer todo: la puerta, el sofá, el grifo. Y nadie se había preguntado quién lo sujetaba.',
  salen='blancaso puky pompa palicaso lasslow perico cotine vuper'),
 dict(n=6, t='Yo soy Monchiman', min=19, seg=1196, hls='v6/cap06.m3u8', mp4='cap06/unake_cap06_v1_1080p.mp4', mb='429 MB',
  corta='Última noche para juntar los mil. Cada uno empeña lo que le hace ser quien es, y el que siempre viene a salvarlos no puede venir.',
  larga='El hambre de Cotine, la risa de Lasslow, las historias de Palicaso. Don Eusebio lo compra todo y lo guarda en tarros. Llega la fiesta, llega el casero y Monchiman no aparece. La puerta de Unaké se cierra con alguien dentro, y la abre quien menos esperaban. Final de la primera temporada.',
  salen='vuper cotine blancaso palicaso lasslow perico puky pompa'),
]
GENTE = dict(
 vuper=('Vuper', 'Rider de monchis. Reparte de noche y nadie se fija en él. Quiere que le vean.'),
 cotine=('Cotine', 'La repostera. Su sueño es servir, por una vez, un postre entero.'),
 palicaso=('Palicaso', 'Dueño de Unaké con su hermano. Habla. Sigue hablando.'),
 blancaso=('Blancaso', 'El otro dueño. Lleva las cuentas y el disgusto.'),
 lasslow=('Lasslow', 'Quiere que le tomen por un señor. Le delata la risa.'),
 perico=('Perico', 'El portero. Se entera de todo y nadie le cree, porque es un pájaro.'),
 puky=('Puky', 'Nunca le invitan. Entra por debajo de la puerta.'),
 pompa=('La Pompa', 'Pincha desde el techo. Contesta, pero cinco preguntas tarde.'))
I = lambda p: f'<svg viewBox="0 0 24 24" aria-hidden="true">{p}</svg>'
PLAY = I('<path d="M7 4.6v14.8c0 .8.9 1.3 1.6.8l11-7.4c.6-.4.6-1.2 0-1.6l-11-7.4C7.9 3.3 7 3.8 7 4.6z" fill="currentColor"/>')
def fila(c):
    n = c['n']
    return f'''<li class="cap" id="cap{n}" data-n="{n}" data-t="{c['t']}" data-hls="{c['hls']}" data-mp4="{D}{c['mp4']}" data-mb="{c['mb']}" data-seg="{c['seg']}" data-salen="{c['salen']}">
<a class="mini" href="{D}{c['mp4']}" data-ver="{n}" aria-label="Ver el capítulo {n}, {c['t']}"><img src="img/m{n}.webp" alt="" width="640" height="360" loading="lazy"><span class="play">{PLAY}</span><i class="barra"><b></b></i></a>
<div class="txt"><h3><span class="num">{n}</span>{c['t']}</h3><p class="dur"><span data-dur>{c['min']} min</span></p><p class="sin">{c['corta']}</p><p class="larga">{c['larga']}</p>
<button class="mas" data-ficha="{n}">Ver la ficha</button></div></li>'''
persona = lambda k: f'<li><img src="img/c-{k}.webp" alt="" loading="lazy" width="420" height="420"><h3>{GENTE[k][0]}</h3><p>{GENTE[k][1]}</p></li>'
u = CAPS[-1]; URL = 'https://opspilotcontact-lgtm.github.io/unake-cap01/'
H = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>UNAKÉ · La serie</title>
<meta name="description" content="Una nube, un algodón de azúcar y un bar que no se sabe si está abierto. UNAKÉ, serie de animación para adultos: {len(CAPS)} capítulos.">
<meta name="theme-color" content="#120d2b">
<meta property="og:type" content="video.tv_show">
<meta property="og:title" content="UNAKÉ · La serie">
<meta property="og:description" content="Serie de animación para adultos. Ya están los capítulos 1, 2, 3, 4, 5 y 6.">
<meta property="og:image" content="{URL}portada6.jpg">
<meta property="og:url" content="{URL}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/c-vuper.webp">
<link rel="preload" href="img/caprasimo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<header class="top"><a class="logo" href="#inicio" aria-label="UNAKÉ, inicio"><img src="img/titulo.webp" alt="" width="900" height="380"></a>
<nav aria-label="Secciones"><a href="#capitulos">Capítulos</a><a href="#gente">Personajes</a></nav></header>
<main>
<section class="hero" id="inicio" aria-label="Capítulo destacado">
<div class="fondo" id="fondo"><img src="img/p{u['n']}.webp" alt="" width="1920" height="1080" fetchpriority="high"></div>
<div class="sobre"><h1><img src="img/titulo.webp" alt="UNAKÉ" width="900" height="380"></h1>
<div id="dest" aria-live="polite"><h2>{u['t']}</h2><p class="meta"><span id="hmeta">Capítulo {u['n']} · {u['min']} min</span><span class="edad">18+</span></p><p class="sin" id="hsin">{u['corta']}</p></div>
<p class="acc"><a class="btn" id="hver" href="{D}{u['mp4']}" data-ver="{u['n']}">{PLAY}<span>Ver capítulo {u['n']}</span></a><button class="btn dos" id="hficha" data-ficha="{u['n']}">Ver la ficha</button></p></div>
<div class="elige" role="group" aria-label="Elegir capítulo destacado">{''.join(f'<button data-dest="{c["n"]}" aria-label="Capítulo {c["n"]}, {c["t"]}"{" aria-pressed=true" if c is u else ""}><img src="img/m{c["n"]}.webp" alt="" width="640" height="360"><span>{c["n"]}</span></button>' for c in CAPS)}</div>
<div class="humo" aria-hidden="true"><i></i><i></i></div>
</section>
<section class="caps" id="capitulos"><h2>Capítulos</h2><ol>
{chr(10).join(map(fila, CAPS))}
</ol></section>
<section class="gente" id="gente"><h2>Los de dentro. Y Puky.</h2><ul>
{chr(10).join(map(persona, GENTE))}
</ul></section>
</main>
<footer><p>UNAKÉ es una serie de animación para adultos.</p><p>La puerta está abierta. Se empuja.</p></footer>

<dialog id="ficha" aria-labelledby="ft"><button class="cerrar" data-cerrar aria-label="Cerrar">{I('<path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>')}</button>
<div class="farte"><img id="fimg" alt="" width="1920" height="1080"><div><h2 id="ft"></h2><p class="acc"><button class="btn" id="fver">{PLAY}<span></span></button><a class="btn dos" id="fbaja"></a></p></div></div>
<div class="fcu"><div><p class="meta"><span id="fmeta"></span><span class="edad">18+</span></p><p id="flarga"></p></div><div><h3>Salen</h3><ul id="fsalen"></ul></div></div>
<div class="fotos" id="ffotos"></div></dialog>

<div class="rep" id="rep" hidden role="dialog" aria-modal="true" aria-label="Reproductor">
<video id="v" playsinline preload="metadata"></video>
<div class="gira" aria-hidden="true"></div>
<div class="arriba"><button data-r="salir" aria-label="Volver a los capítulos">{I('<path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>')}</button><p id="rt"></p></div>
<div class="sig" id="sig" hidden><img alt="" width="640" height="360"><div><p>Siguiente capítulo</p><h3></h3><p class="acc"><button class="btn" id="sver">Ver ahora</button><button class="btn dos" id="sno">Cancelar</button></p></div></div>
<div class="abajo"><div class="linea"><div class="vista" id="vista" hidden><i></i><span></span></div><input id="pos" type="range" min="0" max="1000" value="0" step="1" aria-label="Posición"></div>
<div class="mandos"><button data-r="play" aria-label="Reproducir">{PLAY}</button><button data-r="menos" aria-label="Atrás 10 segundos">{I('<path d="M12 5a8 8 0 1 1-7.6 5.5M12 5L8.5 2M12 5L8.5 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="16.3" font-size="7.5" font-weight="800" text-anchor="middle" fill="currentColor">10</text>')}</button><button data-r="mas" aria-label="Adelante 10 segundos">{I('<path d="M12 5a8 8 0 1 0 7.6 5.5M12 5l3.5-3M12 5l3.5 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="16.3" font-size="7.5" font-weight="800" text-anchor="middle" fill="currentColor">10</text>')}</button>
<button data-r="mudo" aria-label="Quitar el sonido">{I('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="ondas" d="M15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="tacha" d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')}</button><input id="vol" type="range" min="0" max="1" step=".05" value="1" aria-label="Volumen"><span id="tiempo">0:00</span><span class="hueco"></span>
<button data-r="sub" aria-label="Subtítulos" aria-pressed="false">{I('<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.5 12h4M13 12h4.5M6.5 15.5h7M16 15.5h1.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>')}</button><button data-r="otro" aria-label="Siguiente capítulo">{I('<path d="M5 5v14l10-7z" fill="currentColor"/><path d="M18.5 5v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>')}</button><button data-r="full" aria-label="Pantalla completa">{I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>')}</button></div></div>
</div>
<script src="hls.min.js" defer></script><script src="app.js" defer></script>
</body>
</html>
'''
Path(__file__).with_name('index.html').write_text(H, encoding='utf-8', newline='\n'); print(len(H))

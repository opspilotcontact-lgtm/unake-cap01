// UNAKÉ · portada, fichas y reproductor. Sin JS, cada capítulo enlaza a su vídeo.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calma = matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem = { lee: k => { try { return JSON.parse(localStorage.getItem('unake:' + k)); } catch { return null; } }, pon: (k, v) => { try { localStorage.setItem('unake:' + k, JSON.stringify(v)); } catch { } } };
const C = {}, GENTE = {};
$$('.cap').forEach(e => { const d = e.dataset; C[d.n] = { n: +d.n, t: d.t, hls: d.hls, mp4: d.mp4, mb: d.mb, seg: +d.seg, salen: d.salen.split(' '), min: $('[data-dur]', e).textContent, corta: $('.sin', e).textContent, larga: $('.larga', e).textContent, e }; });
$$('.gente li').forEach(l => { GENTE[$('img', l).getAttribute('src').slice(6, -5)] = $('h3', l).textContent; });
const N = Object.keys(C).length, reloj = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

// ── how far each chapter got
const visto = n => mem.lee('t' + n) || 0, aMedias = n => { const t = visto(n); return t > 15 && t < C[n].seg - 25; };
function marcas() {
  for (const n in C) { const m = aMedias(n), e = C[n].e; e.classList.toggle('empezado', m); $('.barra b', e).style.transform = `scaleX(${m ? visto(n) / C[n].seg : 0})`; $('[data-dur]', e).textContent = m ? `Te quedan ${Math.max(1, Math.round((C[n].seg - visto(n)) / 60))} min` : C[n].min; }
  verbo();
}

// ── hero
let dest = 0;
function verbo() { if (!dest) return; const m = aMedias(dest); $('#hver span').textContent = m ? 'Seguir viendo' : 'Ver capítulo ' + dest; $('#hmeta').textContent = `Capítulo ${dest} · ` + (m ? `vas por ${reloj(visto(dest))}` : C[dest].min); }
function destaca(n, anima = true) {
  n = +n; if (n === dest) return; const c = C[n], f = $('#fondo'); dest = n;
  $('#dest h2').textContent = c.t; $('#hsin').textContent = c.corta; $('#hver').dataset.ver = n; $('#hver').href = c.mp4; $('#hficha').dataset.ficha = n; verbo();
  $$('.elige button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.dest === n));
  if (anima) { const d = $('#dest'); d.classList.remove('entra'); void d.offsetWidth; d.classList.add('entra'); }
  if (!anima && f.children.length === 1 && f.firstElementChild.getAttribute('src') === `img/p${n}.webp`) return mueve(n, f);
  const i = new Image(); i.alt = ''; if (!anima) i.style.animation = 'none'; i.src = `img/p${n}.webp`; i.decode().catch(() => { }).then(() => { if (dest !== n) return; f.append(i); setTimeout(() => { while (f.firstChild !== i && f.contains(i)) f.firstChild.remove(); }, 1200); mueve(n, f); });
}
function mueve(n, f) {                      // the poster comes alive a moment later, if there is room and data for it
  if (calma || innerWidth < 900 || navigator.connection?.saveData) return;
  setTimeout(() => {
    if (dest !== n) return; const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, src: `img/b${n}.mp4` }); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.addEventListener('canplaythrough', () => { if (dest !== n || v.isConnected) return; f.append(v); v.play().catch(() => v.remove()); }, { once: true }); v.load();
  }, 1600);
}
const pausaFondo = p => $$('#fondo video').forEach(v => p ? v.pause() : v.play().catch(() => { }));
new IntersectionObserver(([e]) => { pausaFondo(!e.isIntersecting); }).observe($('.hero'));
$$('.elige button').forEach(b => b.addEventListener('click', () => destaca(b.dataset.dest)));
const top_ = $('.top'); addEventListener('scroll', () => top_.classList.toggle('baja', scrollY > innerHeight * .45), { passive: true });

// ── the card of a chapter
const ficha = $('#ficha');
function abre(n) {
  const c = C[n]; $('#fimg').src = `img/p${n}.webp`; $('#ft').textContent = c.t; $('#fver').dataset.ver = n; $('#fver span').textContent = aMedias(n) ? 'Seguir viendo' : 'Ver capítulo ' + n;
  const b = $('#fbaja'); b.href = c.mp4; b.textContent = `Descargar en 1080p (${c.mb})`; $('#fmeta').textContent = `Capítulo ${n} · ${c.min} · Subtítulos en español`; $('#flarga').textContent = c.larga;
  $('#fsalen').replaceChildren(...c.salen.map(k => { const l = document.createElement('li'), i = new Image(); i.src = `img/c-${k}.webp`; i.alt = ''; l.append(i, GENTE[k]); return l; }));
  $('#ffotos').replaceChildren(...[1, 2, 3].map(k => { const i = new Image(); i.src = `img/f${n}-${k}.webp`; i.alt = ''; i.width = 960; i.height = 540; return i; }));
  ficha.showModal(); ficha.scrollTop = 0; document.body.classList.add('fijo');
}
ficha.addEventListener('close', () => { if ($('#rep').hidden) document.body.classList.remove('fijo'); });
ficha.addEventListener('click', e => { if (e.target === ficha || e.target.closest('[data-cerrar]')) ficha.close(); });

// ── player
const rep = $('#rep'), v = $('#v'), pos = $('#pos'), vol = $('#vol'), sig = $('#sig'); let h = null, n = 0, vuelve = null, tq, tarr = false, cuenta = 0, subs = mem.lee('sub') ?? false, noSig = false, desde = 0;
const pinta = () => { const d = v.duration || C[n]?.seg || 1, b = v.buffered.length ? v.buffered.end(v.buffered.length - 1) : 0; if (!tarr) pos.value = v.currentTime / d * 1000; pos.style.setProperty('--p', pos.value / 10 + '%'); pos.style.setProperty('--b', b / d * 100 + '%'); pos.setAttribute('aria-valuetext', reloj(v.currentTime) + ' de ' + reloj(d)); $('#tiempo').textContent = reloj(v.currentTime) + ' / ' + reloj(d); };
const PAUSA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>', PLAY = $('[data-r=play]').innerHTML;
function carga(k) {
  n = +k; const c = C[n]; noSig = false; sig.hidden = true; clearInterval(cuenta); cuenta = 0; if (h) { h.destroy(); h = null; }
  $('#rt').textContent = `${n}. ${c.t}`; $('[data-r=otro]').hidden = n >= N; v.replaceChildren(); v.poster = `img/p${n}.webp`; desde = aMedias(n) ? visto(n) - 2 : 0;
  const s = document.createElement('track'); Object.assign(s, { kind: 'subtitles', srclang: 'es', label: 'Español', src: `sub/${n}.vtt` }); v.append(s); ponSub(subs);
  rep.classList.add('carga'); $('#vista i').style.backgroundImage = `url(img/tira${n}.jpg)`;
  if (window.Hls && Hls.isSupported()) {
    const y = h = new Hls({ maxBufferLength: 40, startPosition: desde, subtitleDisplay: false, renderTextTracksNatively: false }); y.loadSource(c.hls); y.attachMedia(v);
    y.on(Hls.Events.ERROR, (e, x) => { if (!x.fatal || y !== h) return; if (x.type === 'networkError') setTimeout(() => y === h && y.startLoad(), 2000); else if (x.type === 'mediaError') y.recoverMediaError(); });
  } else { v.src = c.hls; if (desde) v.addEventListener('loadedmetadata', () => { v.currentTime = desde; }, { once: true }); }
  v.play().catch(() => despierta()); history.replaceState(null, '', '#' + n);
}
function ver(k) { vuelve = document.activeElement; if (ficha.open) ficha.close(); pausaFondo(true); rep.hidden = false; document.body.classList.add('fijo'); $('main').inert = top_.inert = true; carga(k); despierta(); $('[data-r=play]').focus({ preventScroll: true }); }
function guarda() { if (n && v.currentTime > 1) mem.pon('t' + n, v.ended ? 0 : Math.round(v.currentTime)), mem.pon('ult', n); }
function salir() {
  guarda(); if (document.fullscreenElement) document.exitFullscreen(); v.pause(); if (h) { h.destroy(); h = null; } v.removeAttribute('src'); v.load(); clearInterval(cuenta); rep.hidden = true; document.body.classList.remove('fijo'); $('main').inert = top_.inert = false;
  destaca(n, false); marcas(); if (scrollY < innerHeight) pausaFondo(false); vuelve?.focus?.({ preventScroll: true });
}
function ponSub(s) { subs = s; mem.pon('sub', s); $('[data-r=sub]').setAttribute('aria-pressed', s); for (const t of v.textTracks) t.mode = s ? 'showing' : 'hidden'; }
v.textTracks.addEventListener?.('addtrack', () => ponSub(subs));
function despierta() { rep.classList.remove('quieto'); clearTimeout(tq); tq = setTimeout(() => { if (!v.paused && !tarr && !rep.contains($(':focus-visible'))) rep.classList.add('quieto'); }, 2800); }
const alterna = () => v.paused ? v.play().catch(() => { }) : v.pause(), salta = s => { v.currentTime = Math.min(Math.max(0, v.currentTime + s), (v.duration || 1e9) - .5); };
function full() { if (document.fullscreenElement) document.exitFullscreen(); else if (rep.requestFullscreen) rep.requestFullscreen().then(() => screen.orientation?.lock?.('landscape').catch(() => { })).catch(() => { }); else v.webkitEnterFullscreen?.(); }
const mudo = () => { v.muted = !v.muted; if (!v.muted && !v.volume) v.volume = .6; };
const HACE = { salir, play: alterna, menos: () => salta(-10), mas: () => salta(10), mudo, sub: () => ponSub(!subs), otro: () => { guarda(); carga(Math.min(N, n + 1)); }, full };
$$('[data-r]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); HACE[b.dataset.r](); if (!rep.hidden) despierta(); }));
let toque = 0;
v.addEventListener('pointerup', e => { if (e.pointerType === 'mouse') return alterna(); const a = e.timeStamp, x = e.clientX / innerWidth; if (a - toque < 320 && (x < .35 || x > .65)) { salta(x < .5 ? -10 : 10); toque = a; return despierta(); } toque = a; if (rep.classList.contains('quieto')) despierta(); else rep.classList.add('quieto'); });
v.addEventListener('dblclick', full); rep.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') despierta(); });
v.addEventListener('play', () => { $('[data-r=play]').innerHTML = PAUSA; $('[data-r=play]').setAttribute('aria-label', 'Pausar'); despierta(); });
v.addEventListener('pause', () => { $('[data-r=play]').innerHTML = PLAY; $('[data-r=play]').setAttribute('aria-label', 'Reproducir'); despierta(); guarda(); });
for (const e of ['waiting', 'seeking']) v.addEventListener(e, () => rep.classList.add('carga')); for (const e of ['playing', 'seeked', 'canplay']) v.addEventListener(e, () => rep.classList.remove('carga'));
let ult = 0; v.addEventListener('timeupdate', () => { pinta(); if (Math.abs(v.currentTime - ult) > 5) { ult = v.currentTime; if (!v.paused) guarda(); } if (!sig.hidden && v.duration - v.currentTime > 2) { sig.hidden = true; clearInterval(cuenta); } });
v.addEventListener('progress', pinta); v.addEventListener('loadedmetadata', pinta);
v.addEventListener('ended', () => { mem.pon('t' + n, 0); if (n < N && !noSig) { propon(); let q = 8; const b = $('#sver'); b.textContent = `Ver ahora (${q})`; clearInterval(cuenta); cuenta = setInterval(() => { if (--q <= 0) carga(n + 1); else b.textContent = `Ver ahora (${q})`; }, 1000); } else { despierta(); } });
function propon() { const c = C[n + 1]; $('img', sig).src = `img/m${n + 1}.webp`; $('h3', sig).textContent = c.t; $('#sver').textContent = 'Ver ahora'; sig.hidden = false; }
$('#sver').addEventListener('click', () => { mem.pon('t' + n, 0); carga(n + 1); }); $('#sno').addEventListener('click', () => { noSig = true; clearInterval(cuenta); sig.hidden = true; });
pos.addEventListener('input', () => { tarr = true; const d = v.duration || C[n].seg; v.currentTime = pos.value / 1000 * d; mira(pos.value / 1000); pinta(); }); pos.addEventListener('change', () => { tarr = false; $('#vista').hidden = true; despierta(); });
function mira(f) { f = Math.min(1, Math.max(0, f)); const s = f * (v.duration || C[n].seg), k = Math.min(89, Math.round(s / Math.max(8, C[n].seg / 90))), w = pos.clientWidth, e = $('#vista'); e.hidden = false; e.style.left = Math.min(w - 96, Math.max(96, f * w)) + 'px'; $('i', e).style.backgroundPosition = `${-(k % 10) * 192}px ${-Math.floor(k / 10) * 108}px`; $('span', e).textContent = reloj(s); }
pos.addEventListener('pointermove', e => mira((e.clientX - pos.getBoundingClientRect().left) / pos.clientWidth)); pos.addEventListener('pointerleave', () => { if (!tarr) $('#vista').hidden = true; });
const ponVol = () => { const m = v.muted || !v.volume; vol.value = m ? 0 : v.volume; vol.style.setProperty('--p', vol.value * 100 + '%'); vol.style.setProperty('--b', '0%'); $('[data-r=mudo]').classList.toggle('mudo', m); $('[data-r=mudo]').setAttribute('aria-label', m ? 'Poner el sonido' : 'Quitar el sonido'); };
vol.addEventListener('input', () => { v.muted = false; v.volume = +vol.value; }); v.addEventListener('volumechange', () => { ponVol(); mem.pon('vol', v.volume); }); const vg = mem.lee('vol'); if (vg) v.volume = vg; ponVol();
addEventListener('keydown', e => {
  if (rep.hidden || e.ctrlKey || e.metaKey || e.altKey) return; const enBoton = e.target.closest?.('button'), k = e.key.toLowerCase();
  const f = { ' ': enBoton ? null : alterna, k: alterna, arrowleft: () => salta(-10), arrowright: () => salta(10), arrowup: () => { v.volume = Math.min(1, v.volume + .1); }, arrowdown: () => { v.volume = Math.max(0, v.volume - .1); }, m: mudo, f: full, c: () => ponSub(!subs), escape: () => { if (!document.fullscreenElement) salir(); } }[k];
  if (e.key === 'Tab') { const t = $$('button,input', rep).filter(x => x.offsetParent), a = t.indexOf(document.activeElement); if (e.shiftKey ? a <= 0 : a === t.length - 1) { e.preventDefault(); t[e.shiftKey ? t.length - 1 : 0].focus(); } return despierta(); }
  if (f) { e.preventDefault(); f(); if (!rep.hidden) despierta(); }
});
addEventListener('pagehide', guarda); document.addEventListener('visibilitychange', () => { if (document.hidden) guarda(); });

document.addEventListener('click', e => { const a = e.target.closest('[data-ver]'), b = e.target.closest('[data-ficha]'); if (a) { e.preventDefault(); ver(a.dataset.ver); } else if (b) abre(b.dataset.ficha); });
const pide = () => C[location.hash.slice(1)] && location.hash.slice(1), u = mem.lee('ult');
destaca(pide() || (u && C[u] && aMedias(u) ? u : N), false); marcas(); addEventListener('hashchange', () => { if (pide() && rep.hidden) { destaca(pide()); scrollTo(0, 0); } });

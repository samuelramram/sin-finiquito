/* Efectos y música generados al vuelo: ni un archivo de audio */
const Son = (() => {
  let ac, maestro, mus, paso = 0, prox = 0, reloj = null; const S = { mudo: false, musica: true, tension: 0, combo: 0, capa: 0 };
  const listo = () => { if (ac) { if (ac.state === 'suspended') ac.resume(); return true; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); maestro = ac.createGain(); maestro.gain.value = .9; const k = ac.createDynamicsCompressor(); maestro.connect(k); k.connect(ac.destination); mus = ac.createGain(); mus.gain.value = .5; mus.connect(maestro); return true; } catch (e) { return false; } };
  const tono = (h, d, t, v, a, cu, sal) => { const o = ac.createOscillator(), q = ac.createGain(); o.type = t; o.frequency.setValueAtTime(h, cu); o.frequency.exponentialRampToValueAtTime(Math.max(20, h * a), cu + d); q.gain.setValueAtTime(v, cu); q.gain.exponentialRampToValueAtTime(.0001, cu + d); o.connect(q); q.connect(sal); o.start(cu); o.stop(cu + d + .02); };
  let ruidoB; const ruido = (d, v, f, cu, sal) => { if (!ruidoB) { ruidoB = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate); const x = ruidoB.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; } const s = ac.createBufferSource(), q = ac.createGain(), fl = ac.createBiquadFilter(); s.buffer = ruidoB; s.loop = true; fl.type = 'bandpass'; fl.frequency.value = f; q.gain.setValueAtTime(v, cu); q.gain.exponentialRampToValueAtTime(.0001, cu + d); s.connect(fl); fl.connect(q); q.connect(sal); s.start(cu); s.stop(cu + d); };
  S.nota = (h, d = .1, t = 'square', v = .05, a = .6) => { if (S.mudo || !listo()) return; tono(h, d, t, v, a, ac.currentTime, maestro); };
  S.golpe = (d = .2, v = .2, f = 300) => { if (S.mudo || !listo()) return; ruido(d, v, f, ac.currentTime, maestro); };
  const BAJO = [0, 0, 12, 0, 1, 0, 12, 7, 0, 0, 12, 0, 5, 3, 1, -2], CANTA = [12, 0, 13, 12, 0, 19, 17, 0, 15, 13, 0, 12, 10, 0, 13, 0];
  const agenda = () => { if (!ac) return; const seg = 60 / (138 + S.tension * 34) / 2; if (prox < ac.currentTime) prox = ac.currentTime + .05;
    while (prox < ac.currentTime + .2) { const i = paso % 16, tr = [0, 0, -4, -2][(paso / 16 | 0) % 4] + [0, 5, 12][S.capa || 0], h = n => 55 * Math.pow(2, (n + tr) / 12);
      if (S.capa === 2 && i % 2 === 0) tono(h([12, 16, 19, 24, 28, 24, 19, 16][i / 2]) , .35, 'triangle', .07, 1, prox, mus); if (i % 4 === 0 && S.capa !== 2) tono(130, .13, 'sine', .32, .3, prox, mus); tono(h(BAJO[i]), seg * .9, 'sawtooth', .075, .97, prox, mus); if (i % 4 === 2 || S.combo > 8) ruido(.04, .07, 7000, prox, mus); if (i % 8 === 4) ruido(.11, .16, 1800, prox, mus);
      if (S.combo > 15 && CANTA[i]) tono(h(CANTA[i] + 24), seg * .8, 'square', .03, 1, prox, mus); if (S.tension > .6 && i % 2 === 0) tono(h(37), .05, 'square', .02, 1, prox, mus); prox += seg; paso++; } };
  S.toca = () => { if (S.mudo || !S.musica || reloj || !listo()) return; prox = 0; reloj = setInterval(agenda, 60); };
  S.calla = () => { clearInterval(reloj); reloj = null; };
  return S;
})();

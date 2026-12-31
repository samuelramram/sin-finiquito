/* Bot de balance: node bal.js [corridas]. "err" es el error de puntería en segundos. */
const E = require('./sim.js'), N = +process.argv[2] || 120;
function juega(err, o) {
  const R = E.corrida(o); let n = 0, max = 0; while (Math.abs(E.aguja(R) - E.PERFECTA) > .15 + err) E.paso(R, 1 / 120); let a = .75; for (let i = 0; i < 300 && !E.preve(R, a).pasa; i++) a = .3 + Math.random() * .9; E.lanza(R, a + (Math.random() - .5) * err * .5);
  while (R.fase !== 'fin' && R.fase !== 'gana' && R.t < 900) {
    if (R.fase === 'aduana') { const q = E.opciones(R); const i = Math.random() * q.length | 0, dos = q.length > 1 && R.ob > E.soborno(R) * 2.5; E.sigue(R, q[i], dos ? q[(i + 1) % q.length] : null); }
    if (R.fase === 'milagro') { const q = E.milagros(R); E.milagro(R, q[0]); }
    E.paso(R, 1 / 120); R.ev.length = 0;
    if (R.fase === 'vuela' && !R.slam && R.en >= 1 && R.y > 110 && R.ride <= 0 && R.vy < 350 && ++n % 6 === 0) {
      const x = R.x, d = (Math.random() - .5) * err * R.vx; R.x += d; const q = E.blanco(R); R.x = x; const j = R.jefe;
      if (q && (q === j ? !j.esc : E.TIPOS[q.k].clase !== 'nunca' && (!j || R.en > 2 || R.capa))) E.toca(R);
    }
  }
  return { c: R.fase === 'gana' ? 9 : R.c, g: R.fase === 'gana', t: R.t, ob: R.ob, k: R.kills, cb: R.maxCombo, ti: R.cnt.tierra, ci: R.cnt.cielo, mi: R.cnt.milagro, eco: R.eco };
}
const T = n => ({ liga: n, termo: n, suela: n, lic: n, caja: Math.min(5, n) });
const casos = [['novato', .4, {}], ['normal', .25, {}], ['normal, tienda 3', .25, { tienda: T(3) }], ['normal, tienda 6', .25, { tienda: T(6) }], ['bueno', .13, {}], ['bueno, tienda 4', .13, { tienda: T(4) }], ['bueno, tienda 8, reinc. 4', .13, { tienda: T(8), r: 4, sellos: 4 }], ['bueno, tienda 8, reinc. 8', .13, { tienda: T(8), r: 8, sellos: 8 }]];
if (require.main === module) for (const [l, e, o] of casos) { const r = []; for (let i = 0; i < N; i++) r.push(juega(e, o)); const md = k => r.map(x => x[k]).sort((a, b) => a - b)[N >> 1], pc = k => Math.round(r.filter(x => x[k]).length / N * 100) + '%', h = Array(10).fill(0); r.forEach(x => h[x.c]++);
  console.log(l.padEnd(27), 'fuga', String(Math.round(r.filter(x => x.g).length / N * 100)).padStart(3) + '%', '| círculo', h.join(' ').padEnd(30), '|', md('t').toFixed(0) + 's', 'ob', md('ob').toFixed(0), 'kills', md('k'), 'combo', md('cb'), '| Tierra', pc('ti'), 'Cielo', pc('ci'), 'Milagro', pc('mi')); }
module.exports = { juega };

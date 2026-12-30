/* Sin Finiquito: reglas y física. Sin pantalla, para poder simular miles de fugas.
   Unidades: 10 = 1 metro. El eje y crece hacia arriba. */
const GRAV = 1500, SENTON = 1650;

/* ---------- los nueve círculos: cada uno cambia una regla ---------- */
const CIRCULOS = [
  { n: 'Limbo: sala de espera', regla: 'Sin sorpresas. Disfrútalo, porque es lo último bonito.', m: {} },
  { n: 'Lujuria: motel de paso', regla: 'Ángeles por todos lados. Vienen "a predicar".', m: { angel: 3 } },
  { n: 'Gula: buffet de velorio', regla: 'Piso con grasa de carnitas: azotar te frena más.', m: { fric: 1.5 }, jefe: 'lider' },
  { n: 'Avaricia: Afore', regla: 'Hay más dinero, y drones del SAT cuidándolo.', m: { contador: 3, dron: 2, monedas: 2 } },
  { n: 'Ira: Periférico a las 6', regla: 'Todos corren hacia ti. Tambos por todas partes.', m: { corre: 190, tambo: 2.6 } },
  { n: 'Herejía: grupo de la familia', regla: 'Viento en contra. Son las cadenas de tu tía.', m: { viento: 75 }, jefe: 'karen' },
  { n: 'Violencia: posada de la oficina', regla: 'El doble de fosas sépticas. Alguien no llegó al baño.', m: { fosa: 2.2 } },
  { n: 'Fraude: junta de multinivel', regla: 'Gravedad 25% más fuerte. Te la vendieron como oportunidad.', m: { grav: 1.25 } },
  { n: 'Traición: tu carnal y tu ex', regla: 'El doble de Exes. Y Satanás baja en persona.', m: { ex: 2.2 }, jefe: 'satan' },
];
const EXTRA = { n: 'Horas extra', m: {} };
const REGLAS_EXTRA = [
  { regla: 'Todos corren hacia ti.', m: { corre: 220 } }, { regla: 'Viento en contra.', m: { viento: 95 } }, { regla: 'Gravedad 30% más fuerte.', m: { grav: 1.3 } },
  { regla: 'Fosas por todos lados.', m: { fosa: 2.6 } }, { regla: 'Lluvia de drones del SAT.', m: { dron: 3 } }, { regla: 'Convención nacional de Exes.', m: { ex: 3 } }, { regla: 'Paro general.', m: { sind: 3 } },
];

/* ---------- quién te ayuda y quién te estorba ---------- */
/* clase: bien = siempre ayuda; mal = frena, pero un sentonazo lo revienta; nunca = no se puede romper */
const TIPOS = {
  dia: { n: 'Diablillo', art: 'diablillo', clase: 'bien', p: 10, desde: 0, t: 'Rebotas en él. De sentonazo, sales más rápido.' },
  becario: { n: 'Becario', art: 'becario', clase: 'bien', p: 2.6, desde: 0, t: 'Te regala 1 sentonazo. Él se queda sin café.' },
  coach: { n: 'Coach', art: 'coach', clase: 'bien', p: 2, desde: 0, t: 'Te manda altísimo. Es puro aire caliente.' },
  contador: { n: 'Contador', art: 'contador', clase: 'bien', p: 1.2, desde: 0, t: 'Suelta 8 óbolos cuando truena.' },
  tambo: { n: 'Tambo de aceite', clase: 'bien', p: 1.2, desde: 0, t: 'Explota y te avienta durísimo hacia adelante.' },
  angel: { n: 'Ángel', art: 'auditoria', clase: 'bien', p: 1.4, desde: 0, aire: 1, t: 'Vuela. Si lo chocas, te impulsa y te da 1 sentonazo.' },
  perro: { n: 'Cerbero', art: 'cerbero', clase: 'bien', p: .6, desde: 1, t: 'Te carga en el hocico y arrasa con todos.' },
  sind: { n: 'Sindicalizado', art: 'sindical', clase: 'mal', p: 1.8, desde: 1, t: 'Te frena y te corta el combo. De sentonazo revienta y suelta 4 óbolos.' },
  ex: { n: 'La Ex', art: 'ex', clase: 'mal', p: 1.5, desde: 2, t: 'La que más te frena. Solo se va de un sentonazo.' },
  dron: { n: 'Dron del SAT', clase: 'mal', p: 1.1, desde: 3, aire: 1, t: 'Vuela y te tumba. Un sentonazo lo atraviesa.' },
  fosa: { n: 'Fosa séptica', clase: 'nunca', p: 1.1, desde: 1, t: 'Nunca caigas ahí. Pierdes velocidad, combo y 1 sentonazo.' },
};
const JEFES = {
  lider: { n: 'El Líder Sindical', hp: 3, abre: 2.1, cierra: .9, premio: 40, t: 'Pégale 3 sentonazos cuando NO traiga el escudo.' },
  karen: { n: 'La Lic. Karen, de RH', hp: 5, abre: 1.8, cierra: 1, premio: 80, t: 'Pégale 5 sentonazos sin escudo. Quiere hablar "de tu actitud".' },
  satan: { n: 'Satanás en persona', hp: 7, abre: 1.6, cierra: 1.05, premio: 200, t: 'Pégale 7 sentonazos sin escudo. Mientras siga de pie, la salida se aleja.' },
};

/* ---------- prestaciones ---------- */
/* r: 1 común, 2 rara, 3 maldita, 4 legendaria (pide otras dos). sello: se gana fugándote */
const MEJORAS = {
  hule: { n: 'Rodillas de hule', max: 3, r: 1, t: 'Rebotas 12% más alto. Eran de un difunto; él ya no las usa.' },
  aceite: { n: 'Silla con aceite', max: 1, r: 1, t: 'El piso te frena la mitad. El aceite es de freír gente.' },
  cafe: { n: 'Café de velorio', max: 3, r: 1, t: '+1 sentonazo guardado y se recargan más rápido.' },
  contagio: { n: 'Contagio laboral', max: 2, r: 1, t: 'Demonio que revienta se lleva a sus vecinos. Cuentan para el combo.' },
  pedo: { n: 'Flatulencia póstuma', max: 2, r: 1, t: 'Si vas a azotar, un pedo te salva. Se recarga en unos segundos.' },
  gas: { n: 'Reforma energética', max: 1, r: 1, t: 'Salen muchos más tambos y truenan 50% más fuerte.' },
  demanda: { n: 'Demanda laboral', max: 3, r: 1, t: 'Satanás va 5% más lento. Anda en conciliación.' },
  aguinaldo: { n: 'Aguinaldo completo', max: 1, r: 1, t: 'Doble de óbolos. Lo más fantasioso de este juego.' },
  casco: { n: 'Casco de obra', max: 2, r: 1, t: 'Ignoras el primer golpe que te frene en cada círculo.' },
  grilla: { n: 'Grilla de oficina', max: 1, r: 1, t: 'Tus sentonazos les bajan el doble a los jefes.' },
  coop: { n: 'Cooperación voluntaria', max: 1, r: 1, t: 'Los óbolos sueltos te siguen, y cada uno te recarga tantito.' },
  onda: { n: 'Nalgas sísmicas', max: 2, r: 2, t: 'Tu sentonazo revienta a los de alrededor. Si le pegas al piso, rebotas.' },
  cadena: { n: 'Despido masivo', max: 2, r: 2, t: 'Cada 6 de combo, explosión: te avienta y mata a los de adelante.' },
  acero: { n: 'Coraza sindical', max: 1, r: 2, t: 'Los Sindicalizados y las Exes ahora te impulsan.' },
  iman: { n: 'Imán de pendejos', max: 2, r: 2, t: 'Los demonios que ayudan corren a ponerse donde vas a caer.' },
  perro: { n: 'Croquetas humanas', max: 1, r: 2, t: 'Cerbero sale más seguido y te carga más tiempo.' },
  antig: { n: 'Prima de antigüedad', max: 2, r: 2, t: 'Cada demonio reventado hace crecer tus impulsos toda la corrida.' },
  seguro: { n: 'Seguro de vida', max: 1, r: 2, t: 'Si te atrapan, te vuelve a lanzar una vez. Letra chica: ya estás muerto.' },
  orden: { n: 'Orden de restricción', max: 1, r: 2, t: 'Con Satanás a menos de 50 m, tus impulsos pegan 50% más.' },
  sangre: { n: 'Firma con sangre', max: 1, r: 3, t: 'Tus impulsos pegan 35% más.', mal: 'Satanás va 7% más rápido.' },
  rinon: { n: 'Riñón en garantía', max: 1, r: 3, t: '+2 sentonazos guardados.', mal: 'Rebotas 12% más bajo.' },
  nepo: { n: 'Nepotismo', max: 1, r: 3, t: 'Los Diablillos sueltan 3 óbolos.', mal: 'Salen 50% más estorbos.' },
  ayuno: { n: 'Ayuno intermitente', max: 1, r: 3, t: 'Cada sentonazo acertado se paga solo.', mal: 'Ya no se recargan con el tiempo.' },
  doble: { n: 'Doble turno', max: 1, r: 2, sello: 1, t: 'Tras acertar un sentonazo, el siguiente sale a mitad de precio si lo das en 1 segundo.' },
  credito: { n: 'Sentonazo a crédito', max: 1, r: 2, sello: 3, t: 'Sin café también puedes dar sentonazos. Cada uno te cobra 8% de velocidad.' },
  afore: { n: 'Afore que sí paga', max: 1, r: 1, sello: 5, t: 'En cada aduana ganas 25% de los óbolos que lleves.' },
  terremoto: { n: 'El Gran Sentón', max: 1, r: 4, pide: { onda: 1, contagio: 1 }, t: 'Cada sentonazo acertado limpia toda la pantalla.' },
  metano: { n: 'Gas Metano', max: 1, r: 4, pide: { pedo: 1, gas: 1 }, t: 'Tu pedo explota: te avienta como tambo, mata a los de adelante y se recarga en 3 segundos.' },
  jauria: { n: 'Jauría', max: 1, r: 4, pide: { perro: 1, iman: 1 }, t: 'Cada 20 de combo llega Cerbero por ti.' },
  recorte: { n: 'Recorte de personal', max: 1, r: 4, sello: 7, pide: { cadena: 1, antig: 1 }, t: 'El Despido masivo sale cada 3 de combo.' },
};
const RAREZA = { 1: 'Común', 2: 'Rara', 3: 'Maldita', 4: 'Legendaria' };

/* ---------- lo permanente ---------- */
const TIENDA = {
  liga: { n: 'Liga de calzón', t: 'Sales disparado más fuerte y la zona perfecta crece.', c: 40, max: 8 },
  termo: { n: 'Termo de café', t: 'Recargas sentonazos más rápido.', c: 50, max: 8 },
  suela: { n: 'Resortes de colchón', t: 'Rebotas más alto siempre.', c: 60, max: 8 },
  lic: { n: 'Licenciado barato', t: 'Satanás empieza más lejos y va más lento.', c: 70, max: 8 },
  caja: { n: 'Caja chica', t: '+12% de óbolos por nivel.', c: 80, max: 5 },
  palanca: { n: 'Palanca en la aduana', t: 'Cambias las 3 opciones una vez más por corrida.', c: 150, max: 3 },
};
const precio = (id, lv) => Math.round(TIENDA[id].c * Math.pow(1.62, lv) / 5) * 5;
const SILLAS = {
  oficina: { n: 'Silla de oficina', t: 'La de siempre. Rechina.', sello: 0 },
  gamer: { n: 'Silla gamer', t: 'Impulsos 15% más fuertes, pero guardas 1 sentonazo menos. Las luces no ayudan.', sello: 1 },
  escusado: { n: 'El escusado', t: 'Empiezas con Flatulencia póstuma. Rebotas 6% más bajo.', sello: 3 },
  carrito: { n: 'Carrito del súper', t: 'Empiezas con Casco de obra nivel 2. El café se recarga 20% más lento.', sello: 5 },
  ataud: { n: 'Ataúd con rueditas', t: 'Empiezas con Nalgas sísmicas. El piso te frena más.', sello: 7 },
};
/* Reincidencia: cada nivel suma su regla a las anteriores. El premio se gana al fugarte en ese nivel. */
const NIVELES = [
  { t: 'La fuga normal. Normal para el Infierno.', gana: 'Silla gamer y la prestación Doble turno' },
  { t: 'Satanás va 5% más rápido.', gana: 'Óbolos de por vida: +10%' },
  { t: 'Salen 35% más estorbos.', gana: 'El escusado y la prestación Sentonazo a crédito' },
  { t: 'El café se recarga 20% más lento.', gana: 'Óbolos de por vida: +10%' },
  { t: 'Los jefes aguantan 2 sentonazos más.', gana: 'Carrito del súper y la prestación Afore que sí paga' },
  { t: 'La aduana solo te ofrece 2 prestaciones.', gana: 'Óbolos de por vida: +10%' },
  { t: 'Los estorbos te frenan 30% más.', gana: 'Ataúd con rueditas y la legendaria Recorte de personal' },
  { t: 'Pasas la aduana sin recargar café.', gana: 'Óbolos de por vida: +10%' },
  { t: 'Satanás acelera mientras más tardes en cada círculo.', gana: 'El título de Jefe de Satanás. Y su gafete.' },
];

/* ---------- la corrida ---------- */
const largo = c => 15000 + Math.min(c, 12) * 1200;
function corrida(o = {}, rnd = Math.random) {
  const R = { x: 0, y: 60, vx: 0, vy: 0, en: 3, combo: 0, maxCombo: 0, kills: 0, ob: 0, c: 0, ini: 0, fin: largo(0), ups: {}, foes: [], mon: [], prox: 1150, slam: false, t: 0, tc: 0, tg: rnd() * 6, ride: 0, cdPedo: 0, tDoble: 0, fase: 'apunta', ev: [],
    meta: o.tienda || {}, silla: o.silla || 'oficina', r: o.r || 0, sellos: o.sellos || 0, rnd, seguroUsado: false, cascos: 0, jefe: null, jefeHecho: -1, mod: CIRCULOS[0].m, reroll: (o.tienda || {}).palanca || 0,
    cnt: { senton: 0, sind: 0, ex: 0, dron: 0, tambo: 0, contador: 0, angel: 0, perro: 0, monedas: 0, jefes: 0, golpes: 0, bum: 0, perfecto: 0, ventana: 0 } };
  if (R.silla === 'escusado') R.ups.pedo = 1; if (R.silla === 'carrito') R.ups.casco = 2; if (R.silla === 'ataud') R.ups.onda = 1;
  R.en = enMax(R); R.cascos = up(R, 'casco'); R.sx = -1500 - 60 * (R.meta.lic || 0); return R;
}
const up = (R, k) => R.ups[k] || 0;
const enMax = R => 3 + up(R, 'cafe') + 2 * up(R, 'rinon') - (R.silla === 'gamer' ? 1 : 0);
const velSatan = R => (450 + 43 * Math.min(R.c, 9) + Math.max(0, R.c - 8) * 45) * (1 - .05 * up(R, 'demanda')) * (1 - .018 * (R.meta.lic || 0)) * (R.r >= 1 ? 1.05 : 1) * (up(R, 'sangre') ? 1.07 : 1) * (R.r >= 8 ? 1 + Math.min(.25, R.tc * .006) : 1) * (R.jefe ? .92 : 1);
const rebote = R => (1 + .12 * up(R, 'hule') + .022 * (R.meta.suela || 0)) * (up(R, 'rinon') ? .88 : 1) * (R.silla === 'escusado' ? .94 : 1);
const impulso = R => (1 + Math.min(1.2, R.kills * .003 * up(R, 'antig'))) * (up(R, 'sangre') ? 1.35 : 1) * (R.silla === 'gamer' ? 1.15 : 1) * (up(R, 'orden') && R.x - R.sx < 500 ? 1.5 : 1);
const frenaPiso = R => (up(R, 'aceite') ? .5 : 1) * (R.mod.fric || 1) * (R.silla === 'ataud' ? 1.2 : 1);
const multOb = R => (up(R, 'aguinaldo') ? 2 : 1) * (1 + .12 * (R.meta.caja || 0)) * (1 + .2 * R.r) * (1 + .1 * Math.floor(Math.min(R.sellos, 8) / 2));
const gana = (R, n) => { const g = n * multOb(R); R.ob += g; return g; };

/* ---------- el lanzamiento: ángulo, tensión y ventanilla ---------- */
const PUERTA = 620, HUECO = 92, PERFECTA = .8;
const aguja = R => .5 - .5 * Math.cos(R.tg * (3.6 + .15 * R.r));               // tensión de la liga, 0 a 1
const zona = R => .055 + .006 * (R.meta.liga || 0);                             // media zona perfecta
const altoHueco = R => 315 + 115 * Math.sin(R.tg * 1.35);                       // la ventanilla sube y baja
function fuerza(R, n = aguja(R)) { const q = Math.abs(n - PERFECTA) <= zona(R) ? 'perfecto' : n > PERFECTA ? 'roto' : 'bien'; return { q, v: (q === 'perfecto' ? 1380 : q === 'roto' ? 780 : 760 + 560 * n) * (1 + .035 * (R.meta.liga || 0)) }; }
function lanza(R, ang) {
  const F = fuerza(R); R.vx = Math.max(330, Math.cos(ang) * F.v); R.vy = Math.sin(ang) * F.v; R.fase = 'vuela'; R.puerta = true;
  if (F.q === 'perfecto') { R.combo = R.maxCombo = 5; R.cnt.perfecto++; } R.ev.push({ k: 'lanza', q: F.q });
}
function cruzaPuerta(R) {
  R.puerta = false;
  if (Math.abs(R.y - altoHueco(R)) < HUECO) { R.vx += 190; R.en = enMax(R); R.cnt.ventana++; R.ev.push({ k: 'ventana', g: gana(R, 8) }); }
  else { R.vx *= .72; R.vy = Math.min(R.vy, 260); R.combo = 0; R.ev.push({ k: 'portazo' }); }
}

/* ---------- control: un toque ---------- */
function toca(R) {
  if (R.fase !== 'vuela' || R.ride > 0 || R.slam || R.y < 60 || R.puerta) return false;
  const c = up(R, 'doble') && R.tDoble > 0 ? .5 : 1;
  if (R.en < c) { if (!up(R, 'credito')) { R.ev.push({ k: 'seco' }); return false; } R.vx *= .92; } else R.en -= c;
  R.slam = true; R.ev.push({ k: 'slam' }); return true;
}
const caida = R => R.x + R.vx * Math.max(0, R.y - 40) / SENTON;                 // dónde cae si das el sentonazo ahora

/* ---------- gente ---------- */
function peso(R, k) {
  const d = TIPOS[k], c = Math.min(R.c, 12); if (c < d.desde) return 0;
  let p = d.p * (R.mod[k] || 1);
  if (d.clase !== 'bien') p *= (1 + (c - d.desde) * .11) * (R.r >= 2 ? 1.35 : 1) * (up(R, 'nepo') ? 1.5 : 1);
  if (k === 'tambo' && up(R, 'gas')) p *= 2.8; if (k === 'perro' && up(R, 'perro')) p *= 3; return p;
}
function surte(R) {
  while (R.prox < R.x + 3000) {
    const L = Object.keys(TIPOS).map(k => [k, peso(R, k)]); let s = R.rnd() * L.reduce((a, x) => a + x[1], 0), k = 'dia'; for (const [q, p] of L) if (p && (s -= p) < 0) { k = q; break; }
    if (k !== 'dia' && k === R.ult && TIPOS[k].clase !== 'bien') k = 'dia'; R.ult = k;
    const n = k === 'dia' ? 1 + (R.rnd() * 2.6 | 0) : 1;
    for (let i = 0; i < n; i++) R.foes.push({ k, x: R.prox + i * 98, y: TIPOS[k].aire ? 260 + R.rnd() * 420 : 0, id: R.rnd() });
    if (R.rnd() < .2 * (R.mod.monedas || 1)) { const b = 170 + R.rnd() * 330; for (let i = 0; i < 6; i++) R.mon.push({ x: R.prox + 60 + i * 62, y: b + Math.sin(i / 5 * Math.PI) * 120 }); }
    R.prox += n * 98 + 100 + (k === 'fosa' ? 70 : 0) + R.rnd() * (240 + Math.min(R.c, 10) * 16);
  }
  if (R.foes.length > 60) R.foes = R.foes.filter(f => f.x > R.x - 900 && !(f.m && f.x < R.x - 300)); if (R.mon.length > 40) R.mon = R.mon.filter(m => !m.m && m.x > R.x - 400);
}
function subeCombo(R) {
  R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo);
  if (up(R, 'jauria') && R.combo % 20 === 0 && R.ride <= 0) monta(R);
}
const monta = R => { R.ride = up(R, 'perro') ? 3 : 2; R.slam = false; R.cnt.perro++; R.ev.push({ k: 'perro' }); };
function mata(R, f, prof = 0) {
  if (f.m || f.k === 'fosa') return; f.m = 1; R.kills++; if (f.k in R.cnt) R.cnt[f.k]++; subeCombo(R);
  const b = f.k === 'contador' ? 8 : f.k === 'sind' || f.k === 'dron' ? 4 : f.k === 'ex' ? 5 : f.k === 'dia' && up(R, 'nepo') ? 3 : 1;
  R.ev.push({ k: 'mata', f, g: gana(R, b * Math.min(4, 1 + (R.combo / 15 | 0))), combo: R.combo });
  const ct = up(R, 'contagio'); if (ct && prof < 2) for (const o of R.foes) if (!o.m && Math.abs(o.x - f.x) < 110 + 60 * ct && Math.abs(o.y - f.y) < 200) mata(R, o, prof + 1);
  const cd = up(R, 'cadena'), cada = up(R, 'recorte') ? 3 : cd > 1 ? 5 : 6; if (cd && !R.enBum && R.combo % cada === 0) { R.vx += 75 * impulso(R); explota(R, R.x + 160, 420); }
}
function explota(R, x, d) { R.enBum = true; R.cnt.bum++; R.ev.push({ k: 'bum', x }); for (const o of R.foes) if (!o.m && !TIPOS[o.k].aire && o.x > R.x - 40 && o.x < R.x + d) mata(R, o, 9); R.enBum = false; }
function golpe(R, f, q) {
  if (R.cascos > 0) { R.cascos--; f.m = 1; R.vy = 650; R.slam = false; R.ev.push({ k: 'casco', f }); return; }
  R.vx *= 1 - (1 - q) * (R.r >= 6 ? 1.3 : 1); R.combo = 0; R.slam = false; f.m = 1; R.cnt.golpes++; R.ev.push({ k: 'auch', f });
}
function choca(R, f) {
  const s = R.slam, I = impulso(R), b = rebote(R), d = TIPOS[f.k];
  if (f.k === 'fosa') { if (R.cascos > 0) { golpe(R, f, 1); return; } R.en = Math.max(0, R.en - 1); golpe(R, f, .55); R.vy = 560; return; }
  if (d.clase === 'mal' && !s && !(up(R, 'acero') && f.k !== 'dron')) { golpe(R, f, f.k === 'ex' ? .62 : f.k === 'dron' ? .78 : .7); if (R.vy !== 650) R.vy = f.k === 'dron' ? -500 : 430; return; }
  if (f.k === 'perro') { mata(R, f); monta(R); return; }
  if (f.k === 'dron') { mata(R, f); R.vx += 60 * I; return; }                    // el sentonazo lo atraviesa y sigue
  let vx = s ? 98 : 6, vy = s ? 880 : 600;
  if (f.k === 'coach') { vy = s ? 1300 : 1000; vx = s ? 80 : 20; }
  if (f.k === 'becario') R.en = Math.min(enMax(R), R.en + 1);
  if (f.k === 'tambo') { vx = 230 * (up(R, 'gas') ? 1.5 : 1); vy = 960; R.ev.push({ k: 'bum', x: f.x }); }
  if (f.k === 'angel') { vx = 150; vy = 700; R.en = Math.min(enMax(R), R.en + 1); }
  if (d.clase === 'mal') vx = 125;
  R.vx += vx * I + Math.max(0, 880 - R.vx) * (s ? .28 : .07); R.vy = vy * b; R.slam = false; if (s) acierto(R, f.x); mata(R, f);
}
function acierto(R, x) {
  R.cnt.senton++; R.en = Math.min(enMax(R), R.en + (up(R, 'ayuno') ? 1 : .5)); R.tDoble = 1; R.ev.push({ k: 'pega', x });
  const o = up(R, 'terremoto') ? 9 : up(R, 'onda'); if (o) for (const q of R.foes) if (!q.m && Math.abs(q.x - x) < 120 + 85 * o && (o === 9 || q.y < 250)) mata(R, q, 1);
}

/* ---------- jefes ---------- */
function pasoJefe(R, dt) {
  const k = (R.c < 9 ? CIRCULOS[R.c].jefe : R.c % 3 === 2 ? ['lider', 'karen', 'satan'][(R.c / 3 | 0) % 3] : null);
  if (!R.jefe && k && R.jefeHecho !== R.c && R.x > R.ini + (R.fin - R.ini) * .42) { const J = JEFES[k], hp = J.hp + (R.r >= 4 ? 2 : 0) + Math.max(0, R.c - 8); R.jefe = { k, hp, max: hp, x: R.x + 1500, t: 0, tira: 3, dolor: 0 }; R.jefeHecho = R.c; R.ev.push({ k: 'jefe' }); }
  const j = R.jefe; if (!j) return; const J = JEFES[j.k];
  j.t += dt; j.dolor -= dt; j.esc = j.t % (J.abre + J.cierra) > J.abre;
  const tx = R.x + R.vx * .3 + 40 + 250 * Math.sin(j.t * 1.25), v = (R.vx + 420) * dt; j.x += Math.max(-v, Math.min(v, tx - j.x));
  if ((j.tira -= dt) < 0) { j.tira = 4.2; R.foes.push({ k: 'dron', x: R.x + R.vx * 1.1 + 500, y: 230 + R.rnd() * 330, id: R.rnd() }); R.foes.sort((a, b) => a.x - b.x); }
  if (Math.abs(j.x - R.x) < 100 && R.y < 190 && (R.vy <= 200 || R.ride > 0) && j.dolor <= 0) {
    const s = R.slam || R.ride > 0; j.dolor = .35; R.ride = 0; R.slam = false;
    if (s && !j.esc) { j.hp -= up(R, 'grilla') ? 2 : 1; R.vy = 980; R.vx += 85 * impulso(R) + Math.max(0, 950 - R.vx) * .3; acierto(R, j.x); subeCombo(R); R.ev.push({ k: 'dano', j }); }
    else if (j.esc) { R.vy = 820; R.vx *= .84; R.combo = 0; R.ev.push({ k: 'escudo', j }); } else R.vy = 720;
    if (j.hp <= 0) { R.jefe = null; R.cnt.jefes++; R.vx += 260; R.vy = 1200; R.sx = Math.min(R.sx, R.x - 1300); R.en = enMax(R); R.ev.push({ k: 'jefeMuere', j, g: gana(R, J.premio) }); }
  }
}

/* ---------- un paso de tiempo ---------- */
function paso(R, dt) {
  if (R.fase === 'apunta') { R.tg += dt; return; }
  if (R.fase !== 'vuela') return;
  const g = GRAV * (R.mod.grav || 1);
  R.t += dt; R.tc += dt; R.tg += dt; R.cdPedo -= dt; R.tDoble -= dt;
  if (!up(R, 'ayuno')) R.en = Math.min(enMax(R), R.en + dt * (.27 + .08 * up(R, 'cafe') + .02 * (R.meta.termo || 0)) * (R.r >= 3 ? .8 : 1) * (R.silla === 'carrito' ? .8 : 1));
  surte(R); if (R.puerta && R.x >= PUERTA) cruzaPuerta(R);
  if (R.mod.corre) for (const f of R.foes) if (!f.m && !TIPOS[f.k].aire && f.k !== 'fosa' && f.k !== 'tambo' && f.x < R.x + 1800) f.x -= R.mod.corre * dt;
  if (R.ride > 0) {
    R.ride -= dt; R.y = 78; R.vy = 0; R.vx = Math.max(R.vx, 1000 + R.c * 45); R.x += R.vx * dt;
    for (const f of R.foes) if (!f.m && !TIPOS[f.k].aire && f.k !== 'fosa' && Math.abs(f.x - R.x) < 75) { f.k === 'perro' ? f.m = 1 : mata(R, f, 9); }
    if (R.ride <= 0) { R.vy = 930; R.ev.push({ k: 'salta' }); }
  } else {
    R.vy = R.slam ? -SENTON : R.vy - g * dt; R.x += R.vx * dt; R.y += R.vy * dt;
    if (R.vx > 1200) R.vx -= (R.vx - 1200) * .55 * dt; if (R.mod.viento) R.vx = Math.max(200, R.vx - R.mod.viento * dt);
    const im = up(R, 'iman');
    if (im && R.vy < 0) { const tl = (R.vy + Math.sqrt(R.vy * R.vy + 2 * g * Math.max(0, R.y))) / g, px = R.x + R.vx * tl; for (const f of R.foes) if (!f.m && !TIPOS[f.k].aire && TIPOS[f.k].clase === 'bien' && f.k !== 'tambo' && Math.abs(f.x - px) < 330) f.x += Math.sign(px - f.x) * Math.min(Math.abs(px - f.x), 170 * im * dt); }
    for (const f of R.foes) if (!f.m && Math.abs(f.x - R.x) < (f.k === 'fosa' ? 62 : 54) && (TIPOS[f.k].aire ? Math.abs(R.y - f.y) < 72 : f.k === 'fosa' ? R.y <= 6 && R.vy <= 0 : R.y < 80 && R.vy <= 200)) { choca(R, f); break; }
    if (R.y <= 0 && R.vy <= 0 && R.ride <= 0) piso(R);
  }
  for (const m of R.mon) if (!m.m) { const dx = R.x - m.x, dy = R.y + 40 - m.y; if (up(R, 'coop') && Math.abs(dx) < 330 && Math.abs(dy) < 380) { m.x += (dx * 5 + R.vx) * dt; m.y += dy * 7 * dt; } if (Math.abs(dx) < 62 && Math.abs(dy) < 78) { m.m = 1; R.cnt.monedas++; if (up(R, 'coop')) R.en = Math.min(enMax(R), R.en + .12); R.ev.push({ k: 'moneda', x: m.x, y: m.y, g: gana(R, 1) }); } }
  pasoJefe(R, dt);
  R.sx = Math.max(R.sx + velSatan(R) * dt, R.x - 1600);
  if (R.sx >= R.x - 40) {
    if (up(R, 'seguro') && !R.seguroUsado) { R.seguroUsado = true; R.sx = R.x - 1500; R.vx = 1200; R.vy = 1100; R.slam = false; R.ride = 0; R.ev.push({ k: 'seguro' }); }
    else { R.fase = 'fin'; R.ev.push({ k: 'fin' }); }
  } else if (R.x >= R.fin) {
    if (R.jefe && R.jefe.k === 'satan') { R.fin += 6000; R.ev.push({ k: 'aleja' }); return; }
    if (R.jefe) { R.jefe = null; R.vx *= .7; R.ev.push({ k: 'jefeGana' }); }
    R.c++; R.fase = R.c === 9 ? 'gana' : 'aduana'; if (up(R, 'afore')) R.ob *= 1.25; R.ev.push({ k: 'circulo' });
  }
}
function piso(R) {
  R.y = 0; const p = up(R, 'pedo'), o = up(R, 'onda') || up(R, 'terremoto'), mt = up(R, 'metano');
  if (p && R.cdPedo <= 0 && !R.slam) { R.vy = mt ? 1000 : 820; R.vx += mt ? 230 : 55; R.cdPedo = mt ? 3 : p > 1 ? 5 : 8; R.ev.push({ k: 'pedo' }); if (mt) explota(R, R.x + 60, 500); }
  else if (R.slam && o) { R.vy = 700; R.vx *= .95; R.ev.push({ k: 'pega', x: R.x }); for (const q of R.foes) if (!q.m && Math.abs(q.x - R.x) < 120 + 85 * o && q.y < 250) mata(R, q, 1); }
  else if (R.vy < -120) { R.vx *= 1 - Math.min(.7, (R.slam ? .32 : .22) * frenaPiso(R)); R.vy = Math.min(480, -R.vy * .4); if (R.combo > 2) R.ev.push({ k: 'pierde', combo: R.combo }); R.combo = 0; R.ev.push({ k: 'suelo' }); }
  else { R.vy = 0; R.vx -= R.vx * .42 * frenaPiso(R) * dt0; }
  R.slam = false; R.vx = Math.max(140, R.vx);
}
const dt0 = 1 / 120;

/* ---------- aduana ---------- */
const cumple = (R, k) => Object.entries(MEJORAS[k].pide || {}).every(([q, n]) => up(R, q) >= n);
function opciones(R) {
  const L = Object.keys(MEJORAS).filter(k => up(R, k) < MEJORAS[k].max && (MEJORAS[k].sello || 0) <= R.sellos), o = [], n = R.r >= 5 ? 2 : 3;
  const leg = L.filter(k => MEJORAS[k].r === 4 && cumple(R, k)); if (leg.length) o.push(leg[R.rnd() * leg.length | 0]);
  const P = L.filter(k => MEJORAS[k].r < 4).map(k => [k, [0, 1, .6, .4][MEJORAS[k].r]]);
  while (o.length < n && P.length) { let s = R.rnd() * P.reduce((a, x) => a + x[1], 0), i = 0; while (i < P.length - 1 && (s -= P[i][1]) >= 0) i++; o.push(P.splice(i, 1)[0][0]); }
  return o;
}
function sigue(R, k) {
  if (k) R.ups[k] = up(R, k) + 1;
  R.ini = R.fin; R.fin = R.ini + largo(R.c); R.tc = 0; R.reglas = [];
  if (R.c < 9) R.mod = CIRCULOS[R.c].m; else { R.mod = {}; const L = REGLAS_EXTRA.slice(); for (let i = 0; i < Math.min(4, 2 + (R.c - 9) / 3); i++) { const q = L.splice(R.rnd() * L.length | 0, 1)[0]; R.reglas.push(q.regla); Object.assign(R.mod, q.m); } }
  R.foes = []; R.mon = []; R.prox = R.x + 500; R.fase = 'vuela'; R.ride = 0; R.slam = false; R.vx = Math.max(R.vx * .9, 820); R.vy = 980; R.y = Math.max(R.y, 60);
  if (R.r < 7) R.en = enMax(R); else R.en = Math.min(R.en, enMax(R)); R.cascos = up(R, 'casco'); R.sx = Math.min(R.sx, R.x - 1050);
}
if (typeof module !== 'undefined') module.exports = { CIRCULOS, MEJORAS, TIPOS, JEFES, TIENDA, SILLAS, NIVELES, corrida, lanza, toca, paso, opciones, sigue, caida, enMax, aguja, zona, altoHueco, fuerza, velSatan, precio, PERFECTA, up };

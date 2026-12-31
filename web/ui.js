{
  let eventos2 = function() {
    for (const e of R.ev) {
      const F = e.f, K = e.k;
      if (K === "mata") {
        chispas(F.x, F.y + 45, 9, TIPOS[F.k].clase === "mal" ? ["#fff6e2", "#ffd52e", "#d2182b"] : ["#b8182b", "#ff6a1f", "#ffd52e"]);
        Son.nota(190 + Math.min(e.combo, 26) * 32, 0.1);
        if (tmut <= 0) {
          letra(F.x, F.y + 150, azar(GRITOS[F.k] || GRITOS.dia));
          tmut = 0.45;
        }
        if (e.g > 7 && txt.length < 5) letra(F.x + 40, F.y + 90, "+" + f(e.g), "#ffd52e", 40);
        if (e.combo % 15 === 0) aviso(`${e.combo} al hilo. ${azar(ANIMO)}`);
      } else if (K === "pega") {
        sacude(14);
        freno = quieto ? 0 : 0.045;
        chispas(e.x, 20, 14, ["#fff6e2", "#ffd52e"], 700);
        Son.nota(95, 0.22, "sawtooth", 0.09);
        Son.golpe(0.12, 0.2, 220);
        vibra(12);
        vgiro = 9;
      } else if (K === "bum") {
        sacude(24);
        flash = 0.12;
        chispas(e.x, 60, 34, FU, 1e3);
        Son.golpe(0.45, 0.5, 140);
        Son.nota(70, 0.5, "sawtooth", 0.1, 0.3);
        vibra(30);
        vgiro = 16;
      } else if (K === "slam") Son.nota(620, 0.16, "triangle", 0.06, 0.3);
      else if (K === "seco") {
        Son.nota(120, 0.06);
        aviso("Sin café. Aguántate tantito.", 0.7);
      } else if (K === "suelo") {
        sacude(6);
        Son.nota(80, 0.12, "triangle", 0.08);
        chispas(R.x, 5, 7, ["#fff6e2", "#9db9b8"], 260);
        vgiro = -5;
      } else if (K === "pierde") {
        if (e.combo > 7) aviso(`Se acabó el combo de ${e.combo}`);
      } else if (K === "auch") {
        sacude(18);
        flash = -0.18;
        Son.nota(150, 0.4, "sawtooth", 0.09, 0.4);
        vibra(45);
        letra(F.x, F.y + 190, azar(AUCH[F.k] || ["¡Ay!"]), "#ffd52e", 40);
        aviso({ viene: "El viene-viene te cobró", querubin: "Te cantó un querubín", nubarron: "Te cayó un rayo", ex: "Te agarró la Ex", sind: "Te detuvo el sindicato", dron: "Te cayó el SAT", fosa: "Te fuiste a la fosa" }[F.k], 1.6);
        if (F.k === "fosa") chispas(F.x, 10, 24, ["#6f8f1e", "#a5c93a", "#5a3b12"], 500);
      } else if (K === "casco") {
        sacude(10);
        Son.nota(900, 0.15, "square", 0.06, 0.5);
        letra(F.x, F.y + 150, "¡CLONC!", "#ffd52e", 48);
        aviso(`El casco aguantó. Te quedan ${R.cascos}.`);
      } else if (K === "pedo") {
        chispas(R.x - 30, 30, 24, ["#b6c94a", "#8aa02c", "#dbe58a"], 420);
        Son.nota(75, 0.5, "sawtooth", 0.11, 1.5);
        letra(R.x, 150, "¡PRRRT!", "#dbe58a", 46);
      } else if (K === "perro") {
        aviso("¡Agárrate del hocico!");
        Son.nota(240, 0.4, "sawtooth", 0.09, 0.5);
        sacude(12);
      } else if (K === "seguro") {
        sacude(26);
        aviso("El seguro sí pagó. Milagro.", 2.2);
        Son.nota(300, 0.7, "square", 0.07, 2.5);
      } else if (K === "moneda") {
        Son.nota(1050, 0.07, "square", 0.03, 1.4);
        chispas(e.x, e.y, 2, ["#ffd52e"], 200);
      } else if (K === "lanza") {
        vgiro = 7;
        R.lz = e.q;
        Son.nota(180, 0.5, "sawtooth", 0.08, 3);
        if (e.q === "perfecto") {
          letras("¡PERFECTO!", 1.1);
          vibra(25);
          flash = 0.1;
          Son.nota(500, 0.4, "square", 0.06, 2);
        } else if (e.q === "roto") letras("Se rompió el calzón", 1.2, "#ff9aa5");
      } else if (K === "ventana") {
        letras("¡POR LA VENTANILLA!", 1.1);
        sacude(8);
        chispas(R.x, R.y + 40, 26, FU, 800);
        Son.nota(660, 0.35, "square", 0.07, 2);
      } else if (K === "portazo") {
        letras("Portazo en el hocico", 1.1, "#ff9aa5");
        sacude(26);
        vibra(60);
        Son.golpe(0.3, 0.5, 160);
        chispas(R.x, R.y + 40, 20, ["#f7dfae", "#b8182b"], 700);
      } else if (K === "aparece") {
        letras(e.que === "elevador" ? "¡ELEVADOR!" : "¡ESCALERA AL CIELO!", 1.6);
        aviso("Cáele de sentonazo para subir", 3);
        Son.nota(440, 0.5, "square", 0.08, 2);
        vibra([20, 30, 20]);
      } else if (K === "casi") {
        aviso("¡De sentonazo, güey! Se te fue.", 1.8);
        Son.nota(200, 0.3, "square", 0.06, 0.5);
      } else if (K === "sube") {
        freno = 1;
        sordo = 1.25;
        lento = 0.3;
        flash = 0.5;
        banT = 0;
        txt = [];
        estela = [];
        sacude(34);
        chispas(R.x, R.y, 80, e.n === 2 ? ["#fff", "#ffd52e", "#8fd0ff"] : ["#6d3b1f", "#ffd52e", "#fff"], 1500);
        letras(CAPAS[e.n].n, 2, "#fff");
        aviso(CAPAS[e.n].sub, 5);
        Son.nota(220, 1, "sawtooth", 0.1, 4);
        vibra([40, 30, 80]);
      } else if (K === "baja") {
        freno = 0.35;
        sordo = 0.5;
        lento = 0.4;
        flash = e.motivo === "milagro" ? 0.4 : -0.3;
        txt = [];
        estela = [];
        sacude(36);
        letras(e.motivo === "milagro" ? "¡MILAGRO!" : "DE VUELTA AL INFIERNO", 1.6, e.motivo === "milagro" ? "#ffd52e" : "#ff9aa5");
        aviso(azar(BAJADAS[e.motivo]), 3);
        Son.golpe(0.6, 0.6, 120);
        Son.nota(500, 0.8, "sawtooth", 0.1, 0.15);
      } else if (K === "red") {
        sacude(10);
        aviso((e.n === 2 ? "Te cachó una nube. " : "La coladera aguantó. ") + (R.red ? "Te queda una." : "La próxima te vas para abajo."), 2.4);
        Son.nota(300, 0.3, "triangle", 0.1, 1.8);
      } else if (K === "aura") {
        letra(F.x, F.y + 150, "Me la pelas", "#ffd52e", 40);
        Son.nota(1e3, 0.12, "triangle", 0.06, 1.3);
      } else if (K === "milagro") {
        const esta = R;
        Son.nota(520, 1, "triangle", 0.1, 2);
        setTimeout(() => {
          if (R === esta) vMilagro2();
        }, 1100);
      } else if (K === "jefe") {
        const J = JEFES[R.jefe.k];
        letras("¡" + J.n + "!", 2.2, "#fff");
        aviso(J.t, 5);
        sacude(30);
        vibra([40, 40, 80]);
        Son.nota(60, 1, "sawtooth", 0.13, 1.8);
      } else if (K === "dano") {
        sacude(22);
        chispas(e.j.x, (e.j.y || 0) + 120, 30, ["#fff", "#ffd52e", "#b8182b"], 900);
        letra(e.j.x, (e.j.y || 0) + 290, azar(e.j.k === "pedro" ? ["¡Blasfemia!", "¡Mis llaves!", "¡No vienes en la lista!"] : ["¡Ay, cabrón!", "¡Eso es acoso!", "¡Te voy a boletinar!", "¡Mi espalda!"]), "#fff");
        vibra(35);
      } else if (K === "escudo") {
        sacude(12);
        Son.nota(1200, 0.25, "triangle", 0.1, 0.5);
        letra(e.j.x, (e.j.y || 0) + 300, "¡TRAE ESCUDO!", "#c9d8dc", 42);
      } else if (K === "jefeMuere") {
        sacude(40);
        flash = 0.3;
        lento = Math.min(lento, 0.25);
        chispas(e.j.x, 120, 90, FU, 1500);
        letras(azar(e.j.k === "pedro" ? ["¡SE ABRIÓ LA CADENA!"] : ["¡DESPEDIDO!", "¡A LA CALLE!", "¡SIN CARTA DE RECOMENDACIÓN!"]), 1.8);
        letra(e.j.x, 320, "+" + f(e.g), "#ffd52e", 60);
        Son.golpe(0.9, 0.7, 100);
        vibra([60, 30, 120]);
      } else if (K === "jefeGana") aviso("El jefe te cobró derecho de piso. Perdiste velocidad.", 3);
      else if (K === "aleja") {
        letras("La salida se alejó", 1.6, "#ff9aa5");
        aviso("Mientras Satanás siga de pie, no sales.", 3);
      } else if (K === "fin") {
        Son.calla();
        Son.nota(200, 1, "sawtooth", 0.1, 0.2);
        vibra(200);
        setTimeout(() => vFin(true), 900);
      } else if (K === "circulo") llegada2();
    }
    R.ev.length = 0;
  }, llegada2 = function() {
    Son.nota(440, 0.5, "square", 0.07, 2);
    vibra(30);
    sacude(14);
    flash = 0.18;
    chispas(R.x, R.y + 40, 50, FU, 1100);
    letras(R.fase === "gana" ? "¡LIBRE!" : `CÍRCULO ${R.c + 1}`, 1.3, "#fff");
    const esta = R;
    setTimeout(() => {
      if (R === esta) R.fase === "gana" ? vGana() : vAduana2();
    }, 900);
  }, silueta2 = function(par, col, luz, tipo, alto, paso2) {
    const o = R.x * par, vis = W / z, i0 = Math.floor((o - 500) / paso2);
    for (let i = i0; i * paso2 < o + vis + paso2; i++) {
      const x = i * paso2 - o - vis * 0.26, r = h1(i + tipo * 50), a = alto * (0.45 + 0.55 * r), w = paso2 * (0.62 + 0.3 * h1(i + 9));
      g.fillStyle = col;
      if (tipo === 0) {
        g.fillRect(x, -a, w, a + 10);
        g.fillRect(x + w * 0.3, -a - 40, w * 0.12, 42);
        g.fillStyle = luz;
        g.globalAlpha = 0.28;
        for (let k = 0; k < 7; k++) g.fillRect(x + w * (0.15 + 0.27 * (k % 3)), -a + 40 + (k / 3 | 0) * 74 + 20 * h1(i + k), w * 0.14, 26);
        g.globalAlpha = 1;
      } else if (tipo === 1) {
        const t = -a * 0.6;
        g.beginPath();
        g.moveTo(x, 10);
        g.lineTo(x, t);
        g.arc(x + w / 2, t, w / 2, Math.PI, 0);
        g.lineTo(x + w, 10);
        g.fill();
        g.fillRect(x + w / 2 - 9, t - w / 2 - 70, 18, 80);
        g.fillRect(x + w / 2 - 30, t - w / 2 - 50, 60, 16);
      } else if (tipo === 2) {
        g.beginPath();
        g.moveTo(x - 60, 10);
        g.quadraticCurveTo(x + w * 0.4, -a * 0.5, x + w * 0.5, -a * 1.25);
        g.quadraticCurveTo(x + w * 0.7, -a * 0.4, x + w + 80, 10);
        g.fill();
      } else if (tipo === 3) {
        g.fillRect(x + w * 0.45, -a, 14, a + 10);
        g.fillRect(x, -a - 60, w, 90);
        g.fillStyle = luz;
        g.globalAlpha = 0.55;
        g.font = "400 40px Chango, Impact";
        g.textAlign = "center";
        g.fillText(["BAR", "MOTEL", "XXX", "24 H"][r * 4 | 0], x + w / 2, -a, w * 0.85);
        g.globalAlpha = 1;
      } else if (tipo === 4) {
        g.beginPath();
        g.moveTo(x, 10);
        g.lineTo(x, -45);
        g.lineTo(x + w * 0.2, -52);
        g.lineTo(x + w * 0.32, -100);
        g.lineTo(x + w * 0.72, -100);
        g.lineTo(x + w * 0.85, -52);
        g.lineTo(x + w, -45);
        g.lineTo(x + w, 10);
        g.fill();
        g.fillStyle = "#ff3b2a";
        g.fillRect(x + 2, -40, 14, 12);
        g.fillStyle = luz;
        g.fillRect(x + w - 14, -40, 12, 12);
      } else if (tipo === 6) {
        const y = -a * 0.9;
        g.globalAlpha = 0.75;
        g.beginPath();
        g.arc(x, y, w * 0.3, 0, 7);
        g.arc(x + w * 0.32, y - w * 0.16, w * 0.36, 0, 7);
        g.arc(x + w * 0.7, y, w * 0.28, 0, 7);
        g.fill();
        g.globalAlpha = 1;
      } else {
        g.beginPath();
        g.moveTo(x - 50, 10);
        g.lineTo(x + w / 2, -a * 1.1);
        g.lineTo(x + w + 50, 10);
        g.fill();
        g.fillStyle = luz;
        g.globalAlpha = 0.2;
        g.beginPath();
        g.moveTo(x + w / 2, -a * 1.1);
        g.lineTo(x + w + 50, 10);
        g.lineTo(x + w * 0.62, 10);
        g.fill();
        g.globalAlpha = 1;
      }
    }
  }, letrero2 = function(col) {
    if (R.fase === "apunta" || R.puerta) return;
    const par = 0.3, paso2 = 1150, e = 0.8, o = R.x * par, vis = W / z, pr = R.capa ? CAPAS[R.capa].letreros : PROPIOS[Math.min(R.c, 9)], L = R.capa ? pr : pr.concat(LETREROS);
    for (let i = Math.max(0, Math.floor((o - 900) / paso2)); i * paso2 < o + vis + 500; i++) {
      const x = i * paso2 + 900 - o - vis * 0.26, q = h1(i + R.semilla), T = (q < 0.5 ? pr[q * 2 * pr.length | 0] : L[(q * 2 - 1) * L.length | 0]).split("|");
      if (x < -500 || x > vis + 60) continue;
      g.save();
      g.translate(x, 0);
      g.scale(e, e);
      if (R.capa !== 2) {
        g.fillStyle = col;
        g.fillRect(60, -430, 20, 445);
        g.fillRect(400, -430, 20, 445);
      }
      g.fillStyle = "#2c070d";
      g.fillRect(-10, -640, 500, 220);
      g.fillStyle = "#f7dfae";
      g.fillRect(0, -630, 480, 200);
      g.fillStyle = "#2c070d";
      g.textAlign = "center";
      let t = 48;
      g.font = `400 ${t}px Chango, Impact`;
      const m = Math.max(...T.map((a) => g.measureText(a).width));
      if (m > 440) {
        t *= 440 / m;
        g.font = `400 ${t}px Chango, Impact`;
      }
      if (T[1]) {
        g.fillText(T[0], 240, -540);
        g.fillText(T[1], 240, -474);
      } else g.fillText(T[0], 240, -510);
      g.restore();
    }
  }, senal2 = function(q, x, y, T, alarma) {
    const c = TIPOS[q.k].clase, aire = TIPOS[q.k].aire;
    if (c === "mal") {
      const n = 12, r = 74 + Math.sin(T * 10) * 5;
      g.fillStyle = "#ff2338";
      g.beginPath();
      for (let i = 0; i < n * 2; i++) {
        const a = i / n / 2 * 6.283 + T * 0.7, d = i % 2 ? r * 0.78 : r;
        g.lineTo(x + Math.cos(a) * d, y - 48 + Math.sin(a) * d);
      }
      g.closePath();
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 5;
      g.stroke();
    } else if (c === "bien" && !aire) {
      g.fillStyle = "#35d68b";
      g.beginPath();
      g.ellipse(x, 5, 56, 10, 0, 0, 7);
      g.fill();
    } else if (aire && c === "nunca") {
      g.strokeStyle = "#ff2338";
      g.lineWidth = 7;
      g.setLineDash([22, 14]);
      g.beginPath();
      g.arc(x, y - 62, 92, 0, 7);
      g.stroke();
      g.setLineDash([]);
    } else if (q.k === "nube" || q.k === "alma") return;
    else if (aire) {
      g.strokeStyle = "#35d68b";
      g.lineWidth = 7;
      g.beginPath();
      g.arc(x, y - 52, 76, 0, 7);
      g.stroke();
    }
  }, insignia2 = function(q, x, y, alarma) {
    if (TIPOS[q.k].clave) y -= 118 + Math.abs(Math.sin(performance.now() / 160)) * 26;
    const c = TIPOS[q.k].clase, i = { becario: "+1", contador: "$", coach: "▲", tambo: "»", perro: "»»", angel: "+1", pinata: "$", santo: "$", globo: "▲", taxi: "»", elevador: "▲", escalera: "▲" }[q.k];
    if (c === "bien" && !i) return;
    const s = alarma ? 1.6 : 1;
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.textAlign = "center";
    if (c === "bien") {
      g.fillStyle = "#1b7f55";
      g.beginPath();
      g.arc(0, -14, 24, 0, 7);
      g.fill();
      g.strokeStyle = "#fff";
      g.lineWidth = 4;
      g.stroke();
      g.fillStyle = "#fff";
      g.font = "800 25px Barlow, sans-serif";
      g.fillText(i, 0, -5);
    } else {
      g.fillStyle = c === "nunca" ? "#000" : "#d2182b";
      g.strokeStyle = "#fff";
      g.lineWidth = 5;
      g.lineJoin = "round";
      g.beginPath();
      g.moveTo(0, -48);
      g.lineTo(31, 6);
      g.lineTo(-31, 6);
      g.closePath();
      g.stroke();
      g.fill();
      g.fillStyle = "#fff";
      g.font = "800 38px Barlow, sans-serif";
      g.fillText(c === "nunca" ? "×" : "!", 0, 0);
    }
    g.restore();
  }, pinta2 = function(dt, T) {
    const P = pal(R ? R.c : 0), C = P;
    g.setTransform(cv.d, 0, 0, cv.d, 0, 0);
    const cielo = g.createLinearGradient(0, 0, 0, H);
    cielo.addColorStop(0, C[0]);
    cielo.addColorStop(1, C[1]);
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, H);
    if (!R) return;
    const zq = Math.min(W / (R.fase === "apunta" ? 1e3 : (R.capa ? 620 : 560) + R.vx * 0.2), H / 880);
    z += (zq - z) * Math.min(1, dt * 3);
    piS += ((R.fase === "apunta" ? 0.7 : 0.85) - piS) * Math.min(1, dt * 4);
    const suelo = H * piS, yq = Math.max(0, R.y * z - H * 0.46);
    camY += (yq - camY) * Math.min(1, dt * 7);
    temb = Math.max(0, temb - dt * 60);
    const vis = W / z, izq = vis * 0.26, px = R.x - izq;
    g.save();
    g.translate((Math.random() - 0.5) * temb, suelo + camY + (Math.random() - 0.5) * temb);
    g.scale(z, z);
    g.fillStyle = C[5];
    g.globalAlpha = 0.85;
    g.beginPath();
    g.arc(vis * 0.74, -900 - camY / z * 0.6, 150, 0, 7);
    g.fill();
    g.globalAlpha = 1;
    if (R.capa === 2) {
      silueta2(0.06, C[2], C[5], 6, 1500, 520);
    }
    silueta2(0.12, C[2], C[5], P[6], R.capa === 2 ? 900 : 620, 270);
    silueta2(0.28, C[3], C[5], P[7], 300, 220);
    letrero2(C[3]);
    g.fillStyle = C[4];
    g.fillRect(-60, 0, vis + 120, H / z);
    g.fillStyle = C[5];
    g.fillRect(-60, 0, vis + 120, 9);
    g.fillStyle = C[3];
    for (let i = Math.floor(px / 170); i * 170 < px + vis; i++) g.fillRect(i * 170 - px, 34 + h1(i) * 90, 60 + h1(i + 3) * 60, 9);
    if (R.capa === 2) {
      const G2 = g.createLinearGradient(0, -120, 0, 260);
      G2.addColorStop(0, "rgba(255,255,255,0)");
      G2.addColorStop(0.5, "#fff");
      G2.addColorStop(1, "#e2452c");
      g.fillStyle = G2;
      g.fillRect(-60, -120, vis + 120, H / z + 200);
    }
    const pt = R.fin - px;
    if (!R.capa && pt < vis + 200) {
      g.fillStyle = "#f7dfae";
      g.fillRect(pt - 26, -1700, 52, 1700);
      g.fillStyle = "#b8182b";
      for (let i = 0; i < 17; i += 2) g.fillRect(pt - 26, -1700 + i * 100, 52, 100);
      g.fillStyle = "#2c070d";
      g.fillRect(pt - 170, -760, 340, 100);
      g.fillStyle = "#ffd52e";
      g.font = "400 54px Chango, Impact";
      g.textAlign = "center";
      g.fillText(R.c === 8 ? "SALIDA" : "ADUANA", pt, -690);
    }
    if (R.x < 1700) caseta2(-px, T);
    let meta2 = null, mala = null;
    const jf = R.jefe;
    if (R.fase === "vuela" && R.y > 90 && R.ride <= 0 && !R.puerta) {
      const mx = caida(R), b = blanco(R), no = b && (b === jf ? jf.esc : TIPOS[b.k].clase === "nunca"), aereo = b && b !== jf && TIPOS[b.k].aire;
      meta2 = b;
      if (aereo) {
        g.strokeStyle = no ? "#000" : "#ffd52e";
        g.lineWidth = 12;
        g.beginPath();
        g.arc(b.x - px, -b.y - 6, 88 + Math.sin(T * 16) * 5, 0, 7);
        g.stroke();
      } else {
        g.fillStyle = no ? "#000" : b ? "#ffd52e" : "#fff6e2";
        g.globalAlpha = b ? 1 : 0.45;
        g.beginPath();
        g.ellipse((b ? b.x : mx) - px, 18, b ? 74 : 34, b ? 17 : 8, 0, 0, 7);
        g.fill();
        g.globalAlpha = 1;
        if (no) {
          g.strokeStyle = "#ff2338";
          g.lineWidth = 6;
          g.stroke();
        }
      }
      if (no) meta2 = null;
      const gr = gravedad(R), tl = (R.vy + Math.sqrt(R.vy * R.vy + 2 * gr * R.y)) / gr;
      if (!R.slam && tl < 0.75) mala = R.foes.find((q) => !q.m && !q.y && TIPOS[q.k].clase !== "bien" && Math.abs(q.x - R.x - R.vx * tl) < 62);
    }
    for (const m of R.mon) if (!m.m && m.x > px - 50 && m.x < px + vis + 50) {
      const s = Math.abs(Math.cos(T * 4 + m.x));
      g.fillStyle = "#b98c00";
      g.beginPath();
      g.ellipse(m.x - px, -m.y, 19 * s + 5, 22, 0, 0, 7);
      g.fill();
      g.fillStyle = "#ffd52e";
      g.beginPath();
      g.ellipse(m.x - px, -m.y, 15 * s + 2, 17, 0, 0, 7);
      g.fill();
    }
    for (const q of R.foes) if (!q.m) {
      const x = q.x - px;
      if (x < -170 || x > vis + 170) continue;
      const b = Math.sin(T * 9 + q.id * 20), al = q === mala, d = TIPOS[q.k];
      if (q.k === "fosa") {
        pon("fosa", x, 24);
        insignia2(q, x, -26 + b * 4, al);
        continue;
      }
      if (d.aire) {
        const y = -q.y + 60 + b * 12, k = q === meta2 ? 1.14 : 1;
        senal2(q, x, y, T);
        pon(q.k, x, y, k, k * (d.n === "Paloma" || d.n === "Zopilote" ? 1 + Math.sin(T * 22 + q.id * 9) * 0.16 : 1));
        insignia2(q, x + 58, y - 92, al);
      } else {
        senal2(q, x, 0, T);
        pon(q.k, x, 3, q === meta2 ? 1.14 : 1, q.k === "tambo" ? 1 : 1 + b * 0.05);
        insignia2(q, x, -104, al);
      }
    }
    if (jf) {
      g.save();
      g.translate(0, -(jf.y || 0));
      const x = jf.x - px, d = jf.dolor > 0 ? Math.sin(T * 60) * 14 : 0;
      g.fillStyle = "rgba(0,0,0,.35)";
      g.beginPath();
      g.ellipse(x, 8, 110, 16, 0, 0, 7);
      g.fill();
      pon(jf.k === "satan" ? "jsatan" : jf.k, x + d, 6 - Math.abs(Math.sin(T * 7)) * 16, 1, jf.dolor > 0 ? 0.82 : 1);
      if (jf.esc) {
        g.fillStyle = "rgba(201,216,220,.3)";
        g.strokeStyle = "#fff";
        g.lineWidth = 11;
        g.beginPath();
        g.arc(x, -112, 150, 0, 7);
        g.fill();
        g.stroke();
      } else {
        g.fillStyle = "#ffd52e";
        g.beginPath();
        g.moveTo(x - 32, -330 + Math.sin(T * 12) * 10);
        g.lineTo(x + 32, -330 + Math.sin(T * 12) * 10);
        g.lineTo(x, -280 + Math.sin(T * 12) * 10);
        g.fill();
      }
      g.restore();
    }
    if (R.fase !== "fin") quien2(px, T, dt);
    const sx = R.sx - px;
    if (R.fase !== "apunta" && sx > -420 && !R.capa) {
      for (const [k, col, e] of [[0, "#d2182b", 70], [1, "#ff6a1f", 10], [2, "#ffd52e", -60]]) {
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(-900, 60);
        g.lineTo(-900, -1700);
        for (let i = 0; i <= 15; i++) g.lineTo(sx + e - 60 + Math.sin(T * 9 + i * 1.7 + k) * 34 + i % 2 * 38, -1700 + i * 118);
        g.closePath();
        g.fill();
      }
      if (!jf || jf.k !== "satan") pon("satan", sx - 90, 10 + Math.sin(T * 12) * 12, 1, 1, 0.06);
    }
    for (const p of part) {
      p.t -= dt;
      p.vy -= 1300 * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0, p.y + p.vy * dt);
      g.fillStyle = p.c;
      g.globalAlpha = lim(p.t * 3, 0, 1);
      g.beginPath();
      g.arc(p.x - px, -p.y, p.r, 0, 7);
      g.fill();
    }
    g.globalAlpha = 1;
    part = part.filter((p) => p.t > 0);
    g.textAlign = "center";
    g.lineJoin = "round";
    for (const t of txt) {
      t.v -= dt;
      t.y += 110 * dt;
      t.x += R.vx * 0.55 * dt * lento;
      g.globalAlpha = lim(t.v * 2.5, 0, 1);
      g.font = `800 ${t.s * Math.max(1, 0.5 / z)}px Barlow, sans-serif`;
      g.lineWidth = 9;
      g.strokeStyle = "#2c070d";
      const mt = g.measureText(t.t).width / 2 + 16, tx = 2 * mt > vis ? vis / 2 : lim(t.x - px, mt, vis - mt);
      g.strokeText(t.t, tx, -t.y);
      g.fillStyle = t.c;
      g.fillText(t.t, tx, -t.y);
    }
    g.globalAlpha = 1;
    txt = txt.filter((t) => t.v > 0);
    g.restore();
    if (R.vx > 1250 && !quieto && R.fase === "vuela") {
      g.strokeStyle = "#fff";
      g.globalAlpha = Math.min(0.35, (R.vx - 1250) / 1500);
      g.lineWidth = 3;
      g.beginPath();
      for (let i = 0; i < 12; i++) {
        const y = h1(i + (T * 14 | 0)) * H, x = h1(i * 3 + (T * 14 | 0)) * W;
        g.moveTo(x, y);
        g.lineTo(x + 90, y);
      }
      g.stroke();
      g.globalAlpha = 1;
    }
    if (R.combo > 2 && R.fase === "vuela") {
      const s = Math.min(62, 32 + R.combo * 0.7);
      g.textAlign = "right";
      g.font = `400 ${s}px Chango, Impact`;
      g.lineWidth = 8;
      g.strokeStyle = "#2c070d";
      g.fillStyle = R.combo > 40 ? "#fff" : "#ffd52e";
      g.strokeText("×" + R.combo, W - 16, H * 0.4);
      g.fillText("×" + R.combo, W - 16, H * 0.4);
    }
    if (banT > 0) {
      banT -= dt;
      g.save();
      g.translate(W / 2, H * 0.5);
      g.rotate(-0.05);
      let s = Math.min(54, W * 0.13);
      g.font = `400 ${s}px Chango, Impact`;
      const m = g.measureText(banda.t).width;
      if (m > W - 36) {
        s *= (W - 36) / m;
        g.font = `400 ${s}px Chango, Impact`;
      }
      g.globalAlpha = lim(banT * 4, 0, 1);
      g.textAlign = "center";
      g.lineWidth = 12;
      g.strokeStyle = "#2c070d";
      g.strokeText(banda.t, 0, 0);
      g.fillStyle = banda.c;
      g.fillText(banda.t, 0, 0);
      g.restore();
    }
    if (flash) {
      if (!quieto) {
        g.fillStyle = flash > 0 ? `rgba(255,246,226,${Math.min(0.5, flash * 2)})` : `rgba(210,24,43,${Math.min(0.5, -flash * 2)})`;
        g.fillRect(0, 0, W, H);
      }
      flash = Math.abs(flash) < dt ? 0 : flash - Math.sign(flash) * dt;
    }
    if (R.fase === "apunta") medidor2(T);
    else enZona = false;
  }, caseta2 = function(x, T) {
    g.strokeStyle = "#6d3b1f";
    g.lineWidth = 24;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(x + 50, 0);
    g.lineTo(x + 50, -90);
    g.lineTo(x + 5, -175);
    g.moveTo(x + 50, -90);
    g.lineTo(x + 100, -175);
    g.stroke();
    const p = x + PUERTA, c = altoHueco(R), a = -c - HUECO - 45, b = -c + HUECO - 45;
    g.fillStyle = "#f7dfae";
    const tope = -Math.max(700, (H * piS - 150) / z);
    g.fillRect(p - 24, tope, 48, a - tope);
    g.fillRect(p - 60, tope - 22, 120, 24);
    g.fillRect(p - 24, b, 48, -b);
    g.fillStyle = "#b8182b";
    g.fillRect(p - 24, a - 60, 48, 30);
    g.fillRect(p - 24, b + 30, 48, 30);
    if (tira && preve(R, tira.a).pasa) {
      g.fillStyle = "rgba(53,214,139,.55)";
      g.fillRect(p - 24, a, 48, b - a);
    }
    g.fillStyle = "#35d68b";
    g.fillRect(p - 36, a - 14, 72, 14);
    g.fillRect(p - 36, b, 72, 14);
    pon("verdugo", p + 96, 4, 1, 1 + Math.sin(T * 5) * 0.03);
  }, quien2 = function(px, T, dt) {
    let x = R.x, y = R.y;
    if (tira) {
      x -= tira.dx * 0.62 / z;
      y = Math.max(0, y - tira.dy * 0.5 / z);
      g.strokeStyle = enZona ? "#ffd52e" : "#f29ac0";
      g.lineWidth = 13;
      g.beginPath();
      g.moveTo(5 - px, -172);
      g.lineTo(x - px, -y - 45);
      g.lineTo(100 - px, -172);
      g.stroke();
      const Q = preve(R, tira.a), vx = Math.max(330, Math.cos(tira.a) * Q.v);
      for (let i = 1; i <= 15; i++) {
        const t = Q.t * i / 15;
        g.fillStyle = "#2c070d";
        g.beginPath();
        g.arc(R.x - px + vx * t, -(60 + Math.sin(tira.a) * Q.v * t - GRAV * t * t / 2) - 45, 14, 0, 7);
        g.fill();
        g.fillStyle = Q.pasa ? "#35d68b" : "#fff6e2";
        g.beginPath();
        g.arc(R.x - px + vx * t, -(60 + Math.sin(tira.a) * Q.v * t - GRAV * t * t / 2) - 45, 10, 0, 7);
        g.fill();
      }
    }
    if (R.fase === "vuela") {
      estela.push([R.x, R.y + 50]);
      if (estela.length > 14) estela.shift();
      if (R.vx > 800 && !quieto) {
        for (let i = 1; i < estela.length; i++) {
          g.globalAlpha = i / estela.length * 0.35;
          g.fillStyle = R.combo > 14 ? "#ffd52e" : "#fff6e2";
          g.beginPath();
          g.arc(estela[i][0] - px, -estela[i][1], 6 + i * 1.8, 0, 7);
          g.fill();
        }
        g.globalAlpha = 1;
      }
      g.fillStyle = "rgba(0,0,0,.35)";
      g.beginPath();
      g.ellipse(x - px, 6, Math.max(14, 46 - R.y * 0.04), 8, 0, 0, 7);
      g.fill();
    }
    if (R.ride > 0) pon("perro", R.x - px, 4, 1.35, 1.35 + Math.sin(T * 30) * 0.08);
    giro += vgiro * dt * lento;
    vgiro *= Math.exp(-dt * 1.6);
    if (R.fase === "apunta" || R.ride > 0 || R.y < 5 && Math.abs(R.vy) < 5) giro *= 0.8;
    const sl = R.slam, im = IMG["g_" + R.silla];
    g.save();
    g.translate(x - px, -y - 50);
    if (sl) {
      g.globalAlpha = 0.4;
      g.fillStyle = "#ffd52e";
      g.beginPath();
      g.moveTo(-42, 0);
      g.lineTo(-R.vx * 0.1 - 20, -260);
      g.lineTo(42, 0);
      g.fill();
      g.globalAlpha = 1;
    }
    g.rotate(sl ? 0.1 : giro);
    g.scale(sl ? 0.88 : 1, sl ? 1.16 : 1);
    if (im) g.drawImage(im.c, -53, -68, 107, 126);
    if (R.cascos > 0) {
      g.fillStyle = "#ffd52e";
      g.beginPath();
      g.arc(4, -58, 27, Math.PI, 0);
      g.fill();
      g.fillStyle = "#d9a800";
      g.fillRect(-29, -60, 66, 7);
    }
    g.restore();
  }, medidor2 = function(T) {
    if (!tira) {
      g.textAlign = "center";
      g.font = "700 18px Barlow, sans-serif";
      g.fillStyle = "#ffd9d2";
      g.fillText("Pon el dedo aquí y jala hacia atrás", W / 2, H * 0.85);
    }
    const w = Math.min(420, W - 40), x = (W - w) / 2, y = Math.max(178, H * 0.25), h = 36, n = aguja(R), z0 = PERFECTA - zona(R), z1 = PERFECTA + zona(R), dentro = n >= z0 && n <= z1;
    if (dentro && !enZona && tira) {
      Son.nota(880, 0.08, "triangle", 0.08, 1.2);
      vibra(8);
    }
    enZona = dentro;
    g.fillStyle = "#2c070d";
    g.fillRect(x - 6, y - 6, w + 12, h + 12);
    g.fillStyle = "#6b8f9c";
    g.fillRect(x, y, w * z0, h);
    g.fillStyle = dentro ? "#fff27a" : "#ffd52e";
    g.fillRect(x + w * z0, y, w * (z1 - z0), h);
    g.fillStyle = "#d2182b";
    g.fillRect(x + w * z1, y, w * (1 - z1), h);
    g.fillStyle = "#fff";
    g.strokeStyle = "#2c070d";
    g.lineWidth = 3;
    g.fillRect(x + w * n - 6, y - 12, 12, h + 24);
    g.strokeRect(x + w * n - 6, y - 12, 12, h + 24);
    const ok = tira && preve(R, tira.a).pasa, t = !tira ? "Tensión del calzón" : ok && dentro ? "¡SUELTA!" : ok ? "Buen ángulo. Espera lo amarillo" : "Ajusta el ángulo";
    g.textAlign = "center";
    g.lineJoin = "round";
    g.font = ok && dentro ? "400 38px Chango, Impact" : "800 21px Barlow, sans-serif";
    g.lineWidth = 7;
    g.strokeText(t, W / 2, y + h + 42);
    g.fillStyle = ok && dentro ? "#ffd52e" : "#fff6e2";
    g.fillText(t, W / 2, y + h + 42);
  }, pintaHud2 = function(dt) {
    if (!R || hud.hidden) return;
    const n = enMax(R), L = R.fin - R.ini, pr = lim((R.x - R.ini) / L, 0, 1), d = (R.x - R.sx) / 10;
    $("cir").textContent = `${R.capa ? CAPAS[R.capa].cir : "Círculo " + (R.c + 1)}, ${f(R.x / 10)} m`;
    hud.className = R.capa ? "claro" : "";
    $("ob").textContent = `${f(R.ob)} ób.`;
    $("yo").style.left = pr * 100 + "%";
    $("fuego").style.width = lim((R.sx - R.ini) / L, 0, pr) * 100 + "%";
    $("sat").hidden = R.fase === "apunta";
    $("sat").textContent = R.capa === 2 ? `Operativo en ${Math.max(0, Math.ceil(28 - R.tcapa))} s` : R.capa ? "Satanás te espera abajo" : d < 45 ? `¡Satanás a ${f(Math.max(0, d))} m!` : `Satanás a ${f(d)} m`;
    $("sat").className = (R.capa === 2 ? R.tcapa > 20 : !R.capa && d < 45) ? "ya" : "";
    Son.capa = R.capa;
    Son.tension = lim(1 - (d - 15) / 90, 0, 1);
    Son.combo = R.combo;
    $("en").hidden = R.fase === "apunta";
    if (hEn !== n) {
      hEn = n;
      $("en").innerHTML = "<span><b></b></span>".repeat(n);
    }
    Array.from($("en").children).forEach((e, i) => {
      e.firstChild.style.width = lim(R.en - i, 0, 1) * 100 + "%";
    });
    $("en").className = R.en < 1 ? "seco" : "";
    const j = R.jefe, J = $("jefe");
    J.hidden = !j;
    if (j) {
      const h = `${JEFES[j.k].n}<div>${Array.from({ length: j.max }, (_, i) => `<s class="${i < j.hp ? "v" : ""}"></s>`).join("")}</div>`;
      if (J.h !== h) J.innerHTML = J.h = h;
      J.className = j.esc ? "esc" : "";
    }
    if ((avisoT -= dt) < 0 && R.fase === "vuela") $("aviso").textContent = M.corridas < 2 && R.c === 0 && !R.puerta ? "Marca amarilla en el piso: toca y dale el sentonazo" : "";
  }, cuadro2 = function(ms) {
    const T = ms / 1e3, antR = ant, dt = Math.min(0.05, T - ant);
    ant = T;
    tmut -= dt;
    sordo -= dt;
    if (R && !pausa) {
      if (R.fase === "apunta") {
        if (capa.hidden) paso(R, dt);
      } else if (R.fase === "vuela") {
        lento = Math.min(1, lento + dt * 0.75);
        if (freno > 0) freno -= dt;
        else {
          R.fr = (R.fr || 0) + 1;
          R.fs = (R.fs || 0) + (T - antR);
          if (T - antR > 0.045) R.lag = (R.lag || 0) + 1;
          acum += dt * lento;
          while (acum >= 1 / 120 && R.fase === "vuela") {
            paso(R, 1 / 120);
            acum -= 1 / 120;
          }
          eventos2();
        }
      }
    }
    if (R && !pausa) pinta2(dt, T);
    pintaHud2(dt);
    requestAnimationFrame(cuadro2);
  }, apunta2 = function(fin) {
    const c = R.cnt, d = /* @__PURE__ */ new Date(), p = (n) => String(n).padStart(2, "0"), T = tot(), L = { v: window.__VER || 0, d: `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`, fin, r: R.r, s: R.silla, c: R.c + 1, m: Math.round(R.x / 10), t: Math.round(R.t), k: R.kills, cb: R.maxCombo, ob: Math.round(R.ob), eco: Object.assign({}, R.eco), ups: Object.assign({}, R.ups), sl: R.slams, ac: c.senton, lz: R.lz || "?", vt: c.ventana, g: Object.assign({}, R.golpes), jf: c.jefes, jv: R.jefe ? `${R.jefe.k} ${R.jefe.hp}/${R.jefe.max}` : "", ti: c.tierra, ci: c.cielo, mi: c.milagro, fps: Math.round((R.fr || 0) / (R.fs || 1)), lag: R.lag || 0 };
    M.log = M.log || [];
    if (R.apuntada) M.log.pop();
    else {
      suma(T.lz, L.lz);
      c.ventana ? T.vent++ : T.port++;
    }
    if (fin !== "FUGA") suma(T.muertes, "círculo " + L.c);
    if (!R.apuntada) {
      for (const k in R.golpes) suma(T.golpes, k, R.golpes[k]);
      for (const k in R.ups) suma(T.ups, k);
      T.seg += L.t;
    }
    R.apuntada = 1;
    M.log.push(L);
    if (M.log.length > 15) M.log.shift();
  }, reporte2 = function() {
    const T = tot(), L = (M.log || []).slice().reverse(), n = M.log ? M.log.length : 0, md = (k) => {
      const a = (M.log || []).map((x) => x[k]).sort((a2, b) => a2 - b);
      return n ? a[n >> 1] : 0;
    }, sl = L.reduce((a, x) => a + x.sl, 0), ac = L.reduce((a, x) => a + x.ac, 0);
    return [
      "REPORTE SIN FINIQUITO",
      `versión ${window.__VER || "artefacto"} | ${innerWidth}x${innerHeight} a ${devicePixelRatio}x | ${(navigator.userAgent.match(/Android [^;)]*|iPhone OS \S+|Windows NT \S+|Mac OS X \S+/) || ["?"])[0]} | Chrome ${(navigator.userAgent.match(/Chrome\/(\d+)/) || [0, "?"])[1]}`,
      `corridas ${M.corridas}, fugas ${M.fugas}, reincidencia ${M.nivel} (abierta hasta ${Math.min(8, M.sellos)}), silla ${M.silla}, récord ${Math.round(M.mejor)} m, combo ${M.combo}`,
      `óbolos: traigo ${Math.round(M.ob)}, ganados ${Math.round(T.ganado)}, por pendientes ${T.pend}, gastados ${T.gastado}`,
      `tienda: ${lista(M.tienda)}`,
      `compras (mejora@corrida): ${T.compras.join(" ") || "nada"}`,
      `lanzamientos: ${lista(T.lz)} | ventanilla ${T.vent}, portazo ${T.port}`,
      `muertes: ${lista(T.muertes)}`,
      `golpes: ${lista(T.golpes)}`,
      `prestaciones usadas: ${lista(T.ups)}`,
      `últimas ${n}: mediana ${md("m")} m, ${md("t")} s, ${md("ob")} ób., combo ${md("cb")}, sentonazos acertados ${sl ? Math.round(ac / sl * 100) : 0}%`,
      "",
      ...L.map((x) => `${x.d} v${x.v} ${x.fin} | R${x.r} ${x.s} | círc ${x.c}, ${x.m} m, ${x.t} s | ${x.k} kills, x${x.cb} | sentón ${x.ac}/${x.sl} | lanz ${x.lz}${x.vt ? " ventanilla" : " portazo"} | ób ${x.ob} (${lista(x.eco)}) | golpes: ${lista(x.g)} | jefes ${x.jf}${x.jv ? ", vivo " + x.jv : ""} | tierra ${x.ti} cielo ${x.ci} milagro ${x.mi} | ${lista(x.ups)} | ${x.fps} fps, ${x.lag} trabones`),
      ERR.length ? "\nerrores: " + ERR.join(" // ") : "\nerrores: ninguno"
    ].join("\n");
  }, vAduana2 = function(re) {
    ops = opciones(R);
    dos = false;
    una = null;
    const c = R.c, C = cir(c), nu = re ? [] : Object.keys(TIPOS).filter((k) => TIPOS[k].desde === c && (TIPOS[k].en || [0]).includes(0) && !M.vistos[k]);
    nu.sort((a, b) => (TIPOS[b].clave || 0) - (TIPOS[a].clave || 0) || (TIPOS[a].clase === "bien") - (TIPOS[b].clase === "bien")).splice(3);
    nu.forEach((k) => {
      M.vistos[k] = 1;
    });
    guarda();
    abre(`<div><h2>Círculo ${c + 1}</h2><h1 style="font-size:clamp(24px,7.5vw,34px)">${C.n}</h1></div>${C.regla ? `<p class="p"><b class="ob">Regla:</b> ${C.regla}</p>` : '<p class="p"><b class="ob">Regla:</b> aquí cambian cada vez. Te enteras adentro.</p>'}${C.jefe ? `<p class="p"><b class="ob">Jefe:</b> ${JEFES[C.jefe].n}. ${JEFES[C.jefe].t}</p>` : ""}${nu.length ? `<div class="nuevos">${nu.map((k) => `<div>${retTipo(k)}<span>${tag(TIPOS[k].clase)} <b>${TIPOS[k].n}.</b> ${TIPOS[k].t}</span></div>`).join("")}</div>` : ""}<div class="espera"><b></b></div><div id="ops">${ops.map((k) => carta(k)).join("")}${ops.length > 1 && R.ob >= soborno(R) ? `<button class="sec" data-a="soborna" aria-pressed="false">Sobornar al aduanero y llevarte 2: <em>${soborno(R)} óbolos</em></button>` : ""}${ops.length ? "" : '<button class="cta" data-a="elige">Ya lo tienes todo. Síguele</button>'}${R.reroll > 0 && ops.length ? `<button class="sec" data-a="palanca">Usar palanca y ver otras (te quedan ${R.reroll})</button>` : ""}</div>`, true);
    tranca(re ? 0.35 : 0.9);
  }, vMilagro2 = function() {
    const L = milagros(R);
    abre(`<div><h2>Se abrió la cadena</h2><h1 style="font-size:clamp(26px,8vw,38px)">Escoge un milagro</h1></div><p class="p">San Pedro te regresa al Infierno, pero te deja llevarte algo. Dura toda la corrida.</p><div class="espera"><b></b></div><div id="ops">${L.map((k) => carta(k, "milagro")).join("")}${L.length ? "" : '<button class="cta" data-a="milagro">Ya los tienes todos. Para abajo</button>'}</div>`, true);
    tranca(1);
  };
  var eventos = eventos2, llegada = llegada2, silueta = silueta2, letrero = letrero2, senal = senal2, insignia = insignia2, pinta = pinta2, caseta = caseta2, quien = quien2, medidor = medidor2, pintaHud = pintaHud2, cuadro = cuadro2, apunta = apunta2, reporte = reporte2, vAduana = vAduana2, vMilagro = vMilagro2;
  const $ = (s) => document.getElementById(s), cv = $("cv"), g = cv.getContext("2d"), capa = $("capa"), hud = $("hud"), KEY = "sinfiniquito1";
  const lee = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  };
  const M = Object.assign({ ob: 0, tienda: {}, mejor: 0, combo: 0, fugas: 0, corridas: 0, mudo: false, musica: true, sellos: 0, nivel: 0, silla: "oficina", vistos: {}, pend: [], pendLv: {} }, lee());
  if (M.fugas && !M.sellos) M.sellos = 1;
  const guarda = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(M));
    } catch (e) {
    }
  };
  const azar = (a) => a[Math.random() * a.length | 0], f = (n) => Math.round(n).toLocaleString("es-MX"), quieto = matchMedia("(prefers-reduced-motion:reduce)").matches, lim = (v, a, b) => Math.max(a, Math.min(b, v));
  Son.mudo = M.mudo;
  Son.musica = M.musica;
  const vibra = (p) => {
    if (!M.mudo) try {
      navigator.vibrate && navigator.vibrate(p);
    } catch (e) {
    }
  };
  const PAL = [["#8d1626", "#e2542f", "#6e1020", "#4d0b18", "#2c070d", "#ffb347", 0, 1], ["#5b1050", "#e0407f", "#46103f", "#300a30", "#1f0620", "#ff8fc0", 0, 3], ["#8a3b12", "#f0a03a", "#6b2b10", "#48200e", "#2a1208", "#ffe08a", 2, 1], ["#214a3c", "#c9b042", "#183a30", "#0f2a24", "#081a16", "#ffe45c", 0, 0], ["#70100f", "#ff5a1f", "#550b0c", "#3a0809", "#200405", "#ffc02e", 0, 4], ["#1f3a5f", "#e07a5f", "#182d4a", "#102036", "#081222", "#ffd1b0", 2, 1], ["#3a0d2e", "#d2182b", "#2c0a24", "#1f0719", "#12040f", "#ff7a6a", 0, 3], ["#2c2166", "#b35ad0", "#211850", "#171039", "#0c0822", "#f0b8ff", 5, 5], ["#1b4a66", "#a9dfe8", "#143a52", "#0d293c", "#061722", "#ffffff", 2, 1], ["#1a0508", "#8d1626", "#14040a", "#0d0306", "#050102", "#ff4a2a", 2, 2]];
  const PCAPA = [null, ["#3f9bd8", "#ffe0a0", "#86b2c6", "#5f8aa0", "#39434d", "#fff6e2", 0, 4], ["#6fbdf2", "#fff0c4", "#ffffff", "#dcecfb", "#f4faff", "#ffd52e", 6, 6]];
  const pal = (c) => R && R.capa ? PCAPA[R.capa] : PAL[Math.min(c, 9)], cir = (c) => c < 9 ? CIRCULOS[c] : EXTRA;
  const IMG = {};
  const cuece = (k, m, v, w, h) => {
    const i = new Image();
    i.onload = () => {
      const c = document.createElement("canvas");
      c.width = w * 2;
      c.height = h * 2;
      c.getContext("2d").drawImage(i, 0, 0, w * 2, h * 2);
      IMG[k] = { c, w, h };
    };
    i.src = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="${w * 2}" height="${h * 2}">${m}</svg>`);
  };
  for (const k in TIPOS) if (TIPOS[k].art) k === "angel" ? cuece(k, ARTA.auditoria, "-2 -3 68 76", 118, 132) : cuece(k, ART[TIPOS[k].art], "0 0 64 60", k === "perro" ? 150 : 104, k === "perro" ? 141 : 98);
  cuece("tambo", TAMBO, "4 2 44 58", 74, 98);
  cuece("dron", DRON, "0 8 68 56", 124, 102);
  cuece("fosa", FOSA, "0 0 80 20", 150, 38);
  cuece("verdugo", ART.verdugo, "0 0 64 60", 128, 120);
  for (const k in AIRE) cuece(k, AIRE[k], k === "nube" || k === "nubarron" ? "0 4 64 56" : "-3 0 70 60", k === "nube" || k === "nubarron" ? 156 : k === "alma" ? 84 : 112, k === "nube" || k === "nubarron" ? 136 : k === "alma" ? 72 : 96);
  cuece("taxi", TAXI, "0 4 80 56", 172, 120);
  cuece("elevador", ELEVADOR, "0 -2 64 94", 150, 220);
  cuece("escalera", ESCALERA, "-2 -2 68 96", 150, 212);
  for (const k in GODIN) cuece("g_" + k, GODIN[k], "-3 -2 68 80", 107, 126);
  cuece("satan", ARTA.satan, "-2 -3 68 76", 420, 469);
  for (const [k, a] of [["lider", "sindicato"], ["karen", "karen"], ["jsatan", "satan"], ["pedro", "pedro"]]) cuece(k, ARTA[a], "-2 -3 68 76", 210, 234);
  const retTipo = (k) => k === "angel" ? retratoA("auditoria") : k === "tambo" ? svg(TAMBO, "-6 2 64 58") : k === "dron" ? svg(DRON, "0 6 68 60") : k === "fosa" ? svg(FOSA, "0 -20 80 60") : AIRE[k] ? svg(AIRE[k], "-3 0 70 60") : k === "taxi" ? svg(TAXI, "0 0 80 62") : k === "elevador" ? svg(ELEVADOR, "-14 -2 92 94") : k === "escalera" ? svg(ESCALERA, "-14 -2 92 96") : retrato(TIPOS[k].art), retJefe = (k) => retratoA(k === "lider" ? "sindicato" : k);
  const ETI = { bien: "AYUDA", mal: "ESTORBA", nunca: "NUNCA CAIGAS" }, tag = (c) => `<span class="tag ${c}">${ETI[c]}</span>`;
  const pon = (k, x, y, sx = 1, sy = 1, r = 0) => {
    const i = IMG[k];
    if (!i) return;
    g.save();
    g.translate(x, y);
    if (r) g.rotate(r);
    g.scale(sx, sy);
    g.drawImage(i.c, -i.w / 2, -i.h, i.w, i.h);
    g.restore();
  };
  let R = null, W = 0, H = 0, z = 0.5, camY = 0, pausa = false, tira = null, part = [], txt = [], temb = 0, freno = 0, lento = 1, sordo = 0, giro = 0, vgiro = 0, piS = 0.7, enZona = false, dos = false, una = null, avisoT = 0, tmut = 0, banda = null, banT = 0, flash = 0, libre = 0, dedoEn = 0, enMenu = true, sub = false, estela = [], ops = [], frase = "", hechos = [];
  const mide = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cv.width = W * d;
    cv.height = H * d;
    cv.d = d;
  };
  addEventListener("resize", mide);
  mide();
  const aviso = (t, s = 1.4) => {
    $("aviso").textContent = t;
    avisoT = s;
  };
  const letras = (t, s = 1, c = "#ffd52e") => {
    banda = { t, c };
    banT = s;
  };
  const chispas = (x, y, n, col, v = 500) => {
    if (quieto) n = n / 4 | 0;
    for (let i = 0; i < n && part.length < 170; i++) {
      const a = Math.random() * 6.28, q = v * (0.3 + Math.random());
      part.push({ x, y, vx: Math.cos(a) * q + R.vx * 0.5, vy: Math.sin(a) * q + 200, t: 0.4 + Math.random() * 0.5, r: 5 + Math.random() * 11, c: azar(col) });
    }
  };
  const letra = (x, y, t, c = "#fff6e2", s = 34) => {
    if (txt.length > 6) txt.shift();
    txt.push({ x, y, t, c, s, v: 1.1 });
  };
  const sacude = (n) => {
    if (!quieto) temb = Math.max(temb, n);
  };
  const FU = ["#ffd52e", "#ff6a1f", "#fff6e2"];
  const tranca = (s = 0.85) => {
    libre = performance.now() + s * 1e3;
    const o = $("ops");
    if (!o) return;
    o.className = "tranca";
    const b = capa.querySelector(".espera b");
    if (b) requestAnimationFrame(() => {
      b.style.transition = `width ${s}s linear`;
      b.style.width = "100%";
    });
    setTimeout(() => {
      if ($("ops") === o) o.className = "";
    }, s * 1e3);
  };
  const h1 = (n) => {
    const s = Math.sin(n * 127.1) * 43758.5453;
    return s - Math.floor(s);
  };
  let hEn = -1;
  let ant = 0, acum = 0;
  const abre = (h, vidrio) => {
    capa.className = vidrio ? "vidrio" : "";
    capa.innerHTML = `<div>${h}</div>`;
    capa.hidden = false;
    capa.scrollTop = 0;
    hud.hidden = true;
    Son.calla();
  };
  const cierra = () => {
    capa.hidden = true;
    capa.innerHTML = "";
    hud.hidden = false;
  };
  const gente = (a, b, c) => `<div class="poster">${a}${b}${c}</div>`;
  const recs = () => `<div class="rec"><div><span class="num">${f(M.mejor)}</span>metros, récord</div><div><span class="num">${M.combo}</span>mejor combo</div><div><span class="num">${M.fugas}</span>${M.fugas === 1 ? "fuga" : "fugas"}</div></div>`;
  const alcanza = () => Object.keys(TIENDA).filter((k) => (M.tienda[k] || 0) < TIENDA[k].max && precio(k, M.tienda[k] || 0) <= M.ob).length;
  const botones = () => {
    const n = alcanza();
    return `<div class="cuatro"><button class="sec" data-a="mercado">Mercado negro<br><em>${n ? `Te alcanza para ${n}` : f(M.ob) + " óbolos"}</em></button><button class="sec" data-a="sillas">Tu silla<br><em>${SILLAS[M.silla].n}</em></button><button class="sec" data-a="quienes">Quién ayuda y quién estorba</button><button class="sec" data-a="ajustes">Ajustes y código</button></div>`;
  };
  const ERR = M.err = M.err || [];
  addEventListener("error", (e) => {
    ERR.push(`${e.message} @${(e.filename || "").split("/").pop()}:${e.lineno}`.slice(0, 160));
    if (ERR.length > 6) ERR.shift();
  });
  const tot = () => M.tot = Object.assign({ lz: {}, vent: 0, port: 0, golpes: {}, muertes: {}, ups: {}, ganado: 0, pend: 0, gastado: 0, compras: [], seg: 0 }, M.tot), suma = (o, k, n = 1) => {
    o[k] = (o[k] || 0) + n;
  };
  const lista = (o) => Object.keys(o).filter((k) => Math.round(o[k])).sort((a, b) => o[b] - o[a]).map((k) => `${k} ${Math.round(o[k])}`).join(", ") || "nada";
  const cobro = () => {
    const N = { demonios: "Demonios", sueltos: "Óbolos sueltos", jefes: "Jefes", ventanilla: "Ventanilla", afore: "Afore", sobornos: "Sobornos", vieneviene: "Viene-viene" }, k = Object.keys(R.eco).filter((q) => Math.round(R.eco[q]));
    return k.length ? `<div class="pend">${k.map((q) => `<div><span>${N[q]}</span><span class="ob">${R.eco[q] > 0 ? "+" : "−"}${f(Math.abs(R.eco[q]))}</span></div>`).join("")}</div>` : "";
  };
  const copiaTexto = (t, ok, no) => {
    const viejo = () => {
      const a = document.createElement("textarea");
      a.value = t;
      a.style.cssText = "position:fixed;top:0;left:0;opacity:0";
      document.body.appendChild(a);
      a.select();
      let y = false;
      try {
        y = document.execCommand("copy");
      } catch (e) {
      }
      a.remove();
      y ? ok() : no();
    };
    try {
      navigator.clipboard.writeText(t).then(ok, viejo);
    } catch (e) {
      viejo();
    }
  };
  const vTexto = (t) => {
    sub = true;
    abre(`<h1>Reporte</h1><p>No pude copiarlo solo. Mantén el dedo en el texto, selecciona todo y copia.</p><textarea id="rep" readonly style="min-height:50vh"></textarea>${volver()}`);
    $("rep").value = t;
    $("rep").select();
  };
  const meta = (id) => {
    const p = PENDIENTES.find((q) => q.id === id), l = M.pendLv[id] || 0;
    return { p, n: p.paso === 0 ? p.n : p.paso ? p.n + l : Math.round(p.n * (1 + 0.5 * l)), pr: Math.round(p.p * (1 + 0.45 * l) / 5) * 5 };
  };
  const rellena = () => {
    M.pend = M.pend.filter((id) => PENDIENTES.some((p) => p.id === id));
    while (M.pend.length < 3) {
      const L = PENDIENTES.filter((p) => !M.pend.includes(p.id));
      M.pend.push(azar(L).id);
    }
  };
  rellena();
  const pends = () => `<div class="pend">${hechos.map((h) => `<div class="ok"><span>Cumplido: ${h.t}</span><span>+${h.pr}</span></div>`).join("")}${M.pend.map((id) => {
    const q = meta(id);
    return `<div><span>${q.p.t(q.n)}</span><span class="ob">${q.pr} ób.</span></div>`;
  }).join("")}</div>`;
  const selNivel = () => {
    if (!M.sellos) return "";
    const n = M.nivel, N = NIVELES[n], ya = M.sellos > n;
    return `<div class="nivel"><button data-a="nivel" data-v="-1" ${n ? "" : "disabled"} aria-label="Bajar nivel">−</button><div><b>Reincidencia ${n} de 8</b>${n ? N.t + " Más todo lo de abajo." : N.t}<br><span class="ob">${ya ? `Ya ganada. Óbolos +${n * 20}%` : `Fúgate y ganas: ${N.gana}`}</span></div><button data-a="nivel" data-v="1" ${n < Math.min(8, M.sellos) ? "" : "disabled"} aria-label="Subir nivel">+</button></div>`;
  };
  const vMenu = () => {
    R = null;
    enMenu = true;
    sub = false;
    hechos = [];
    abre(`${gente(retratoA("satan"), godin(M.silla), retrato("verdugo"))}<h1>Sin Finiquito</h1><p>${M.sellos >= 9 ? "Jefe de Satanás. Él te pide permiso para ir al baño. Y aun así te quieres ir." : "Te moriste, te contrataron en el Infierno y ya no aguantas. Agarra tu silla y fúgate por los nueve círculos."}</p>${selNivel()}<button class="cta" data-a="nueva">Renunciar</button>${botones()}<h2>Pendientes</h2>${pends()}${recs()}<p class="chica">Versión ${window.__VER || "de prueba"}</p>`);
  };
  const volver = () => `<button class="cta" data-a="volver">Regresar</button>`;
  const vMercado = () => {
    sub = true;
    abre(`<h1>Mercado negro</h1><p class="p">Traes <b class="ob">${f(M.ob)} óbolos</b>. Todo es robado y todo es para siempre.</p>${Object.entries(TIENDA).map(([k, x]) => {
      const lv = M.tienda[k] || 0, c = precio(k, lv);
      return `<div class="it tien"><div><b class="t">${x.n} <span class="lv">${lv} de ${x.max}</span></b><p>${x.t}</p></div><button class="cta" data-a="compra" data-v="${k}" ${lv >= x.max || M.ob < c ? "disabled" : ""} aria-label="Comprar ${x.n} por ${c} óbolos">${lv >= x.max ? "Tope" : f(c)}</button></div>`;
    }).join("")}${volver()}`);
  };
  const vSillas = () => {
    sub = true;
    abre(`<h1>Tu silla</h1>${Object.entries(SILLAS).map(([k, s]) => {
      const ok = M.sellos >= s.sello;
      return `<div class="it tien con ${ok ? "" : "no"}">${godin(k)}<div><b class="t">${s.n}</b><p>${s.t}${ok ? "" : ` <b>Se gana al fugarte en Reincidencia ${s.sello - 1}.</b>`}</p></div>${ok ? `<button class="cta" data-a="silla" data-v="${k}" ${M.silla === k ? "disabled" : ""}>${M.silla === k ? "Puesta" : "Usar"}</button>` : ""}</div>`;
    }).join("")}${volver()}`);
  };
  const vQuienes = () => {
    sub = true;
    const F = (k, t) => `<div class="it tien" style="grid-template-columns:64px 1fr">${retTipo(k)}<div><b class="t">${t.n}${t.en && !t.en.includes(0) ? ` <span class="lv">${t.en[0] === 1 ? "Tierra" : "Cielo"}</span>` : ""}</b><p>${t.t}</p></div></div>`, por = (c) => Object.entries(TIPOS).filter(([, t]) => t.clase === c).map(([k, t]) => F(k, t)).join("");
    abre(`<h1>Quién es quién</h1><h2>${tag("bien")}</h2><p>Base verde. Siempre conviene caerles.</p>${por("bien")}<h2>${tag("mal")}</h2><p>Estrella roja y señal de alto. Si les caes normal, te frenan. De sentonazo, los revientas.</p>${por("mal")}<h2>${tag("nunca")}</h2><p>Señal negra. Ni con sentonazo.</p>${por("nunca")}<h2>Los tres pisos</h2><p>Con combo de 16 o más, en cada círculo desde el 2 aparece un elevador. Cáele de sentonazo y sales a la Tierra. Allá revienta a 8 y aparece la escalera al Cielo. Mientras estás arriba, Satanás no avanza.</p><h2>Jefes</h2>${Object.entries(JEFES).map(([k, t]) => `<div class="it tien" style="grid-template-columns:64px 1fr">${retJefe(k)}<div><b class="t">${t.n}</b><p>${t.t}</p></div></div>`).join("")}${volver()}`);
  };
  const codigo = () => "SF2." + btoa(unescape(encodeURIComponent(JSON.stringify(Object.assign({}, M, { log: void 0, err: void 0 })))));
  const vAjustes = (m = "") => {
    sub = true;
    abre(`<h1>Ajustes</h1><div class="cuatro"><button class="sec" data-a="mudo">Sonido: <em>${M.mudo ? "no" : "sí"}</em></button><button class="sec" data-a="musica">Música: <em>${M.musica ? "sí" : "no"}</em></button></div><h2>Tu código</h2><p>Guarda todo tu avance. Sirve para pasarlo a la app o a otro aparato.</p><textarea id="cod" aria-label="Código de avance" spellcheck="false">${codigo()}</textarea><div class="cuatro"><button class="sec" data-a="copia">Copiar mi código</button><button class="sec" data-a="carga">Cargar el que pegué</button></div><p class="ob" aria-live="polite">${m}</p><h2>Reporte técnico</h2><p>Tus últimas corridas, dónde te mueres, la economía y datos del cel. Cópialo y pégaselo a Claudio cuando algo no te lata.</p><button class="sec" data-a="reporte">Copiar reporte</button>${volver()}`);
  };
  const carta = (k, a = "elige") => {
    const m = MEJORAS[k] || MILAGROS[k], n = R.ups[k] || 0;
    return `<button class="it r${m.r}" data-a="${a}" data-v="${k}"><span class="rz">${RAREZA[m.r]}</span>${m.max > 1 ? ` <span class="lv">nivel ${n + 1} de ${m.max}</span>` : ""}<b class="t">${m.n}</b>${m.t}${m.mal ? `<span class="mal">Pero: ${m.mal}</span>` : ""}</button>`;
  };
  const cobra = () => {
    const n = R.ob - (R.pagado || 0);
    M.ob += Math.round(n);
    tot().ganado += Math.round(n);
    R.pagado = R.ob;
    M.mejor = Math.max(M.mejor, R.x / 10);
    M.combo = Math.max(M.combo, R.maxCombo);
    hechos = [];
    for (const id of M.pend.slice()) {
      const q = meta(id);
      if (q.p.v(R) >= q.n) {
        hechos.push({ t: q.p.t(q.n), pr: q.pr });
        M.ob += q.pr;
        tot().pend += q.pr;
        M.pendLv[id] = (M.pendLv[id] || 0) + 1;
        M.pend = M.pend.filter((x) => x !== id);
      }
    }
    rellena();
    guarda();
  };
  const vFin = (n) => {
    if (!R) return;
    if (n) {
      apunta2(R.rendido ? "rendido" : "atrapado");
      cobra();
      M.corridas++;
      guarda();
      frase = azar(FINES);
    }
    enMenu = false;
    sub = false;
    const falta = (R.fin - R.x) / 10, bueno = R.x / 10 >= M.mejor - 1 && M.corridas > 1;
    abre(`${gente(retrato("ex"), retratoA("satan"), retrato("becario"))}<h1>Reinstalado</h1><p class="p">${frase}</p><p>${bueno ? '<b class="ob">Récord:</b> ' : ""}${f(R.x / 10)} m, círculo ${R.c + 1}. Te faltaron ${f(falta)} m para ${R.c === 8 ? "la salida" : "la siguiente aduana"}. Reventaste ${R.kills}, combo de ${R.maxCombo}, <b class="ob">+${f(R.ob)} óbolos</b>.</p>${cobro()}<div class="espera"><b></b></div><div id="ops"><button class="cta" data-a="nueva">Otra y ya</button>${botones()}</div><h2>Pendientes</h2>${pends()}<div class="cuatro"><button class="sec" data-a="menu">Portada</button><button class="sec" data-a="reporte">Copiar reporte</button></div>`);
    if (n) tranca(0.6);
  };
  const vGana = () => {
    const n = R.r, primera = M.sellos <= n;
    apunta2("FUGA");
    M.fugas++;
    if (primera) {
      M.sellos = n + 1;
      if (n < 8) M.nivel = n + 1;
    }
    cobra();
    enMenu = false;
    abre(`${gente(retrato("coach"), godin(R.silla), retrato("sindical"))}<h1>Te fugaste</h1><p class="p">Saliste del Infierno. Es lunes, son las 7:58 y checas a las 8. En la entrada te preguntan por qué traes esa cara.</p>${primera ? `<div class="it r4"><span class="rz">Ganaste por Reincidencia ${n}</span><b class="t">${NIVELES[n].gana}</b>${n < 8 ? `Se abrió Reincidencia ${n + 1}: ${NIVELES[n + 1].t}` : "Ya no hay nada más abajo. Ni más arriba."}</div>` : ""}<p>Tardaste ${Math.floor(R.t / 60)} min ${f(R.t % 60)} s, reventaste ${R.kills} y ganaste <b class="ob">${f(R.ob)} óbolos</b>.</p>${cobro()}<div class="espera"><b></b></div><div id="ops"><button class="cta" data-a="menu">Checar entrada</button><button class="sec" data-a="masabajo">Seguir en horas extra, sin final</button></div>${pends()}`);
    tranca(1);
  };
  const ACC = {
    nueva() {
      R = corrida({ tienda: M.tienda, silla: M.silla, r: M.nivel, sellos: M.sellos });
      enMenu = false;
      hechos = [];
      R.semilla = Math.random() * 999;
      z = Math.min(W / 900, H / 880);
      part = [];
      txt = [];
      estela = [];
      giro = vgiro = camY = temb = banT = 0;
      piS = 0.7;
      lento = 1;
      tira = null;
      ini = null;
      cierra();
      avisoT = 1e9;
      $("aviso").textContent = M.corridas < 3 ? "Jala hacia atrás. Cuando los puntos estén verdes y la tensión en lo amarillo, suelta." : `Causa de muerte: ${azar(CAUSAS)}.`;
      Son.nota(330, 0.08);
    },
    soborna(v, b) {
      dos = !dos;
      una = null;
      b.setAttribute("aria-pressed", dos);
      b.innerHTML = dos ? "Trato hecho. Escoge 2, o toca aquí para arrepentirte" : `Sobornar al aduanero y llevarte 2: <em>${soborno(R)} óbolos</em>`;
      capa.querySelectorAll(".it.va").forEach((x) => x.classList.remove("va"));
    },
    milagro(v) {
      milagro(R, v);
      cierra();
      acum = 0;
      eventos2();
      Son.toca();
    },
    elige(v, b) {
      if (dos && v) {
        if (una === v) {
          una = null;
          b.classList.remove("va");
          return;
        }
        if (!una) {
          una = v;
          b.classList.add("va");
          return;
        }
        sigue(R, una, v);
      } else sigue(R, v);
      cierra();
      acum = 0;
      lento = 0.12;
      sordo = 0.45;
      estela = [];
      letras("¡Agárrate!", 0.9, "#fff");
      if (R.c >= 9) aviso(R.reglas.join(" "), 4);
      else aviso(cir(R.c).n, 1.8);
      Son.nota(520, 0.2, "square", 0.06, 1.5);
      Son.toca();
    },
    palanca() {
      if (R.reroll > 0) {
        R.reroll--;
        vAduana2(true);
      }
    },
    masabajo() {
      vAduana2();
    },
    menu() {
      vMenu();
    },
    mercado() {
      vMercado();
    },
    sillas() {
      vSillas();
    },
    quienes() {
      vQuienes();
    },
    ajustes() {
      vAjustes();
    },
    reporte(v, b) {
      const t = reporte2(), ok = () => {
        b.textContent = "Copiado. Pégalo en el chat";
      };
      copiaTexto(t, ok, () => vTexto(t));
    },
    volver() {
      pausa ? vPausa() : R && R.fase === "fin" ? vFin(false) : vMenu();
    },
    nivel(v) {
      M.nivel = lim(M.nivel + +v, 0, Math.min(8, M.sellos));
      guarda();
      const y = capa.scrollTop;
      vMenu();
      capa.scrollTop = y;
    },
    silla(v) {
      M.silla = v;
      guarda();
      vSillas();
    },
    compra(v) {
      const lv = M.tienda[v] || 0, c = precio(v, lv);
      if (M.ob < c || lv >= TIENDA[v].max) return;
      M.ob -= c;
      M.tienda[v] = lv + 1;
      tot().gastado += c;
      tot().compras.push(`${v}${lv + 1}@${M.corridas}`);
      if (M.tot.compras.length > 60) M.tot.compras.shift();
      guarda();
      Son.nota(520, 0.15);
      const y = capa.scrollTop;
      vMercado();
      capa.scrollTop = y;
    },
    mudo() {
      M.mudo = Son.mudo = !M.mudo;
      guarda();
      vAjustes();
    },
    musica() {
      M.musica = Son.musica = !M.musica;
      guarda();
      vAjustes();
    },
    copia() {
      copiaTexto(codigo(), () => vAjustes("Copiado. Guárdalo donde no lo vea Satanás."), () => {
        const t = $("cod");
        t.focus();
        t.select();
      });
    },
    carga() {
      try {
        const t = $("cod").value.trim();
        if (!/^SF2\./.test(t)) throw 0;
        const d = JSON.parse(decodeURIComponent(escape(atob(t.slice(4)))));
        if (typeof d.ob !== "number" || typeof d.tienda !== "object") throw 0;
        Object.assign(M, d);
        if (!SILLAS[M.silla]) M.silla = "oficina";
        Son.mudo = M.mudo;
        Son.musica = M.musica;
        rellena();
        guarda();
        vAjustes("Listo, avance cargado.");
      } catch (e) {
        vAjustes("Ese código no sirve. Cópialo completo.");
      }
    },
    sigue() {
      pausa = false;
      cierra();
      lento = 0.15;
      sordo = 0.3;
      letras("¡Agárrate!", 0.8, "#fff");
      Son.toca();
    },
    rendir() {
      pausa = false;
      R.rendido = 1;
      R.fase = "fin";
      vFin(true);
    }
  };
  capa.addEventListener("pointerdown", () => {
    dedoEn = performance.now();
  });
  capa.addEventListener("click", (e) => {
    const b = e.target.closest("[data-a]");
    if (!b || b.disabled) return;
    if (b.closest("#ops") && (performance.now() < libre || e.detail && dedoEn < libre)) return;
    ACC[b.dataset.a](b.dataset.v, b);
  });
  const vPausa = () => {
    sub = false;
    abre(`<h1>En el baño</h1><p class="p">${azar(PAUSAS)}</p>${Object.keys(R.ups).length ? `<h2>Prestaciones</h2><div class="pend">${Object.keys(R.ups).map((k) => `<div><span><b>${MEJORAS[k].n}${R.ups[k] > 1 ? " " + R.ups[k] : ""}.</b> ${MEJORAS[k].t}</span></div>`).join("")}</div>` : ""}<button class="cta" data-a="sigue">Seguir la fuga</button><div class="cuatro"><button class="sec" data-a="quienes">Quién ayuda y quién estorba</button><button class="sec" data-a="ajustes">Ajustes y código</button></div><button class="sec" data-a="rendir">Rendirme</button>`, true);
  };
  const ponPausa = () => {
    if (!R || pausa || R.fase !== "vuela" || !capa.hidden) return false;
    pausa = true;
    vPausa();
    return true;
  };
  $("bpausa").onclick = () => {
    if (R && R.fase === "apunta") vMenu();
    else ponPausa();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      ponPausa();
      Son.calla();
    }
  });
  let ini = null;
  const suelta = (t) => {
    lanza(R, t.a);
    tira = null;
    avisoT = 0;
    acum = 0;
    lento = 1;
    eventos2();
    Son.toca();
  };
  cv.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (!R || pausa || !capa.hidden) return;
    if (R.fase === "apunta") {
      ini = { x: e.clientX, y: e.clientY };
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (x) {
      }
    } else if (sordo <= 0) toca(R);
  });
  cv.addEventListener("pointermove", (e) => {
    if (!ini || !R || R.fase !== "apunta") return;
    const L = Math.min(110, W * 0.22), dx = Math.max(0, ini.x - e.clientX), dy = Math.max(0, e.clientY - ini.y), d = Math.hypot(dx, dy);
    if (d < 14) {
      tira = null;
      return;
    }
    const k = Math.min(1, L / d);
    tira = { dx: dx * k, dy: dy * k, a: lim(Math.atan2(dy, dx), 0.3, 1.2) };
  });
  const sube = () => {
    if (ini && R && R.fase === "apunta") {
      if (tira) suelta(tira);
      else aviso("Arrastra hacia atrás y abajo, y suelta en lo amarillo.", 1e9);
    }
    ini = null;
  };
  cv.addEventListener("pointerup", sube);
  cv.addEventListener("pointercancel", () => {
    ini = null;
    tira = null;
  });
  addEventListener("keydown", (e) => {
    if (!R || !capa.hidden) return;
    if (e.code === "Space") {
      e.preventDefault();
      if (e.repeat) return;
      if (R.fase === "apunta") tira = { a: 0.7, dx: 60, dy: 50 };
      else if (sordo <= 0) toca(R);
    }
    if (tira && (e.code === "ArrowUp" || e.code === "ArrowDown")) tira.a = lim(tira.a + (e.code === "ArrowUp" ? 0.04 : -0.04), 0.3, 1.2);
    if ((e.code === "KeyP" || e.code === "Escape") && !e.repeat) ponPausa();
  });
  addEventListener("keyup", (e) => {
    if (e.code === "Space" && R && R.fase === "apunta" && tira) suelta(tira);
  });
  window.__atras = () => {
    if (ponPausa()) return true;
    if (pausa && !sub) {
      ACC.sigue();
      return true;
    }
    if (sub) {
      ACC.volver();
      return true;
    }
    if (R && (R.fase === "apunta" || R.fase === "fin")) {
      vMenu();
      return true;
    }
    return !enMenu;
  };
  window.__enMenu = () => enMenu && !sub;
  window.__juego = () => R;
  window.__M = M;
  vMenu();
  requestAnimationFrame(cuadro2);
  window.__ub = true;
}

// ===== CONFIGURACIÓN (ajusta aquí el balance) =====
// Balance actual: el primer jefe (piso 10) llega entre ~5 y ~10 minutos de juego.
const CLAVE = 'mazmorra-infinita-v2';
const MEJORAS = [
  {id:'espada',  nombre:'⚔️ Afilar espada', coste:10,   clic:2, dps:0},
  {id:'heroe',   nombre:'🛡️ Entrenar héroe', coste:25,  clic:0, dps:3},
  {id:'arquera', nombre:'🏹 Arquera',        coste:200,  clic:0, dps:18},
  {id:'maga',    nombre:'🔮 Maga',           coste:1500, clic:0, dps:100}
];
const ENEMIGOS = ['🦇','🐀','🕷️','💀','🧟','👻'];
const OBJETOS = [['Anillo gastado',5],['Amuleto rúnico',12],['Corona maldita',30]];
const ENEMIGOS_POR_PISO = 5, TIEMPO_JEFE = 40, PISO_RETIRO = 20;
const VIDA_BASE = 140, VIDA_POR_PISO = 1.17, VIDA_JEFE = 4, ORO_POR_VIDA = 0.02;

// ===== ESTADO Y GUARDADO =====
const inicial = () => ({oro:0, piso:1, bajas:0, niveles:{}, botin:0, legado:0});
let s = inicial();
try { Object.assign(s, JSON.parse(localStorage.getItem(CLAVE))); } catch (e) {}
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(s)); } catch (e) {} };

// Estado temporal (no se guarda)
let enemigo, tiempoJefe = 0, furia = 0;
const espera = {golpe:0, furia:0};

// ===== CÁLCULOS =====
const $ = id => document.getElementById(id);
const num = n => Intl.NumberFormat('es', {notation:'compact', maximumFractionDigits:1}).format(n);
const nivel = id => s.niveles[id] || 0;
const coste = m => Math.ceil(m.coste * 1.15 ** nivel(m.id));
const bono = () => (1 + s.legado * 0.25) * (1 + s.botin / 100);
const dañoClic = () => (1 + MEJORAS.reduce((t, m) => t + m.clic * nivel(m.id), 0)) * bono();
const dps = () => MEJORAS.reduce((t, m) => t + m.dps * nivel(m.id), 0) * bono() * (furia > 0 ? 3 : 1);
const avisar = texto => $('mensaje').textContent = texto;
const esJefe = () => s.piso % 10 === 0;

// ===== COMBATE =====
function nuevoEnemigo() {
  const max = Math.ceil(VIDA_BASE * VIDA_POR_PISO ** (s.piso - 1) * (esJefe() ? VIDA_JEFE : 1));
  enemigo = {max, vida:max};
  tiempoJefe = esJefe() ? TIEMPO_JEFE : 0;
  $('enemigo').textContent = esJefe() ? '🐉' : ENEMIGOS[Math.floor(Math.random() * ENEMIGOS.length)];
}

function dañar(cantidad) {
  enemigo.vida -= cantidad;
  if (enemigo.vida > 0) return;
  s.oro += Math.ceil(enemigo.max * ORO_POR_VIDA);
  if (esJefe()) {
    soltarBotin();
    s.piso++;
    s.bajas = 0;
  } else if (++s.bajas >= ENEMIGOS_POR_PISO) {
    s.piso++;
    s.bajas = 0;
  }
  nuevoEnemigo();
}

function soltarBotin() {
  const azar = Math.random();
  const [nombre, valor] = OBJETOS[azar < 0.6 ? 0 : azar < 0.9 ? 1 : 2];
  s.botin += valor;
  avisar(`Jefe derrotado. Encontraste: ${nombre} (+${valor}% de daño).`);
}

// ===== INTERFAZ =====
const botones = MEJORAS.map(m => {
  const b = document.createElement('button');
  b.onclick = () => {
    const precio = coste(m);
    if (s.oro < precio) return;
    s.oro -= precio;
    s.niveles[m.id] = nivel(m.id) + 1;
    guardar();
    pintar();
  };
  $('tienda').appendChild(b);
  return b;
});

function pintar() {
  $('recursos').textContent = `💰 ${num(s.oro)} oro · Clic ${num(dañoClic())} · ${num(dps())} daño/s`;
  $('info').textContent = `Piso ${s.piso}, ` + (esJefe()
    ? `jefe: quedan ${Math.ceil(tiempoJefe)} s`
    : `enemigo ${s.bajas + 1} de ${ENEMIGOS_POR_PISO}`) + ` (${num(Math.max(0, enemigo.vida))} de vida)`;
  $('vida').style.width = Math.max(0, enemigo.vida / enemigo.max * 100) + '%';
  MEJORAS.forEach((m, i) => {
    botones[i].innerHTML = `<span>${m.nombre} (nv. ${nivel(m.id)})<br><small>+${m.clic || m.dps} ${m.clic ? 'por clic' : 'daño/s'}</small></span><b>${num(coste(m))} 💰</b>`;
    botones[i].disabled = s.oro < coste(m);
  });
  for (const [id, nombre] of [['golpe','💥 Golpe crítico'], ['furia','🔥 Furia x3']]) {
    $(id).disabled = espera[id] > 0;
    $(id).textContent = espera[id] > 0 ? `${nombre} (${Math.ceil(espera[id])} s)` : nombre;
  }
  $('botin').textContent = `+${s.botin}% de daño por objetos. Los sueltan los jefes cada 10 pisos.`;
  $('retiro').disabled = s.piso < PISO_RETIRO;
  $('retiro').textContent = s.piso < PISO_RETIRO
    ? `Retirarse (desde el piso ${PISO_RETIRO}). Legado: ${s.legado}`
    : `Retirarse y ganar ${Math.floor(s.piso / 10)} de legado`;
}

// ===== EVENTOS =====
$('enemigo').onclick = () => { dañar(dañoClic()); pintar(); };
$('golpe').onclick = () => { if (espera.golpe > 0) return; espera.golpe = 10; dañar(dañoClic() * 20); pintar(); };
$('furia').onclick = () => { if (espera.furia > 0) return; espera.furia = 30; furia = 8; pintar(); };

$('retiro').onclick = () => {
  s = {...inicial(), legado: s.legado + Math.floor(s.piso / 10), botin: Math.floor(s.botin / 2)};
  furia = espera.golpe = espera.furia = 0;
  nuevoEnemigo(); guardar(); pintar();
  avisar('Tu heredero toma la espada. Conserva el legado y la mitad del botín.');
};

// Borrar pide un segundo clic para confirmar
let confirmando = false;
$('borrar').onclick = () => {
  if (!confirmando) {
    confirmando = true;
    $('borrar').textContent = 'Toca otra vez para borrar todo';
    setTimeout(() => { confirmando = false; $('borrar').textContent = 'Borrar partida'; }, 3000);
    return;
  }
  confirmando = false;
  $('borrar').textContent = 'Borrar partida';
  s = inicial(); nuevoEnemigo(); guardar(); pintar();
  avisar('Partida borrada. La mazmorra te espera de nuevo.');
};

// ===== BUCLE PRINCIPAL =====
let antes = Date.now();
setInterval(() => {
  const ahora = Date.now(), dt = Math.min((ahora - antes) / 1000, 1);
  antes = ahora;
  furia = Math.max(0, furia - dt);
  for (const id in espera) espera[id] = Math.max(0, espera[id] - dt);
  if (dps() > 0) dañar(dps() * dt);
  if (esJefe() && (tiempoJefe -= dt) <= 0) {
    s.piso--; s.bajas = 0; nuevoEnemigo();
    avisar('El jefe te venció. Vuelves un piso: mejora tu equipo e inténtalo de nuevo.');
  }
  pintar();
}, 100);
setInterval(guardar, 5000);
addEventListener('beforeunload', guardar);

nuevoEnemigo();
pintar();

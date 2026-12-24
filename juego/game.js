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
const ENEMIGOS_POR_PISO = 5, TIEMPO_JEFE = 40, PISO_RETIRO = 20;
const VIDA_BASE = 140, VIDA_POR_PISO = 1.17, VIDA_JEFE = 4, ORO_POR_VIDA = 0.02;

// Equipo y dropeo
const PROB_DROP = 0.12;  // probabilidad de que un monstruo normal suelte equipo
const CRIT_BASE = 20;    // el Golpe crítico multiplica el daño por clic este número
const FURIA_BASE = 8;    // segundos que dura la Furia
const GOLPE_ESPERA = 10, FURIA_ESPERA = 30;
const MAX_INV = 32;      // celdas del inventario (8 columnas x 4 filas)
const VENTA = [5, 15, 40, 100, 250, 600]; // oro por rareza al vender por inventario lleno

// Rarezas (colores de Fortnite: común, poco común, raro, épico, legendario, mítico)
// peso = probabilidad de cada rareza al dropear (monstruo normal / jefe)
const RAREZAS = [
  {nombre:'Común',       color:'#b8b8b8', peso:55,  pesoJefe:20},
  {nombre:'Poco común',  color:'#41d64f', peso:26,  pesoJefe:30},
  {nombre:'Raro',        color:'#3aa3ff', peso:12,  pesoJefe:28},
  {nombre:'Épico',       color:'#c15bff', peso:5,   pesoJefe:14},
  {nombre:'Legendario',  color:'#ff9b2f', peso:1.7, pesoJefe:6.5},
  {nombre:'Mítico',      color:'#ffd23e', peso:0.3, pesoJefe:1.5}
];

// Ranuras de equipamiento (la posición en la pantalla la define styles.css)
const RANURAS = [
  {id:'cabeza',  nombre:'Cabeza',                    emoji:'🪖'},
  {id:'torso',   nombre:'Torso',                     emoji:'🧥'},
  {id:'cuello',  nombre:'Cuello (collares)',         emoji:'📿'},
  {id:'brazoDer',nombre:'Brazo derecho',             emoji:'💪'},
  {id:'brazoIzq',nombre:'Brazo izquierdo',           emoji:'🤛'},
  {id:'manoDer', nombre:'Mano derecha (anillo)',     emoji:'💍'},
  {id:'manoIzq', nombre:'Mano izquierda (anillo)',   emoji:'💍'},
  {id:'piernas', nombre:'Piernas',                   emoji:'🥾'},
  {id:'arma',    nombre:'Arma principal',            emoji:'⚔️'},
  {id:'arma2',   nombre:'Arma secundaria',           emoji:'🗡️'},
  {id:'pocion',  nombre:'Poción de curas',           emoji:'🧪'}
];

// Ranuras que muestran una silueta tenue cuando están vacías
const SILUETAS = {cabeza:'🪖', torso:'🧥', brazoDer:'💪', brazoIzq:'🤛', piernas:'🥾'};

// Catálogo de objetos (5 por rareza) con potenciadores pasivos
const ITEMS = {
  // --- Común ---
  cascoCuero:    {nombre:'Casco de cuero agrietado', emoji:'🪖', ranura:'cabeza',  rareza:0, efecto:{clic:0.02}},
  jubonLino:     {nombre:'Jubón de lino',            emoji:'🧥', ranura:'torso',   rareza:0, efecto:{dps:0.02}},
  collarCuentas: {nombre:'Collar de cuentas',        emoji:'📿', ranura:'cuello',  rareza:0, efecto:{oro:0.02}},
  brazaleteCuero:{nombre:'Brazalete de cuero',       emoji:'🧤', ranura:'brazoIzq',rareza:0, efecto:{clic:0.02}},
  vialTurbio:    {nombre:'Vial de agua turbia',      emoji:'🧪', ranura:'pocion',  rareza:0, efecto:{jefe:2}},
  // --- Poco común ---
  mascaraLadron: {nombre:'Capucha del ladrón',        emoji:'🥷', ranura:'cabeza',  rareza:1, efecto:{oro:0.04}},
  corazaHierro:  {nombre:'Coraza de hierro',          emoji:'🛡️', ranura:'torso',   rareza:1, efecto:{dps:0.04}},
  amuletoGarra:  {nombre:'Amuleto de garra de oso',   emoji:'🧿', ranura:'cuello',  rareza:1, efecto:{clic:0.04}},
  botasLadron:   {nombre:'Botas del ladrón',          emoji:'🥾', ranura:'piernas', rareza:1, efecto:{oro:0.04}},
  hachaLenador:  {nombre:'Hacha de leñador',          emoji:'🪓', ranura:'arma',    rareza:1, efecto:{clic:0.04}},
  // --- Raro ---
  yelmoGuardia:  {nombre:'Yelmo de guardia',          emoji:'🪖', ranura:'cabeza',  rareza:2, efecto:{clic:0.07}},
  jubonOso:      {nombre:'Jubón de piel de oso',      emoji:'🧥', ranura:'torso',   rareza:2, efecto:{dps:0.07}},
  anilloLadron:  {nombre:'Anillo del ladrón',         emoji:'💍', ranura:'manoIzq', rareza:2, efecto:{oro:0.07}},
  arcoFresno:    {nombre:'Arco de fresno',            emoji:'🏹', ranura:'arma2',   rareza:2, efecto:{dps:0.07}},
  guantesMalla:  {nombre:'Guanteletes de malla',      emoji:'🧤', ranura:'brazoDer',rareza:2, efecto:{clic:0.07}},
  // --- Épico ---
  coronaCaballero:{nombre:'Corona de caballero caído',emoji:'👑', ranura:'cabeza',  rareza:3, efecto:{clic:0.12}},
  cotaEscamas:   {nombre:'Cota de escamas',           emoji:'🐉', ranura:'torso',   rareza:3, efecto:{dps:0.12}},
  amuletoAlquimista:{nombre:'Amuleto del alquimista', emoji:'⚗️', ranura:'cuello',  rareza:3, efecto:{furia:0.25}},
  hachaVerdugo:  {nombre:'Hacha del verdugo',         emoji:'🪓', ranura:'arma',    rareza:3, efecto:{clic:0.12}},
  guanteVerdugo: {nombre:'Guantelete del verdugo',    emoji:'🥊', ranura:'brazoIzq',rareza:3, efecto:{crit:6}},
  // --- Legendario ---
  yelmoConquistador:{nombre:'Yelmo del conquistador', emoji:'🪖', ranura:'cabeza',  rareza:4, efecto:{clic:0.18}},
  anilloZafiro:  {nombre:'Anillo de zafiro',          emoji:'💍', ranura:'manoDer', rareza:4, efecto:{oro:0.18}},
  arcoViento:    {nombre:'Arco del viento del norte', emoji:'🌀', ranura:'arma2',   rareza:4, efecto:{dps:0.18}},
  grebasTitan:   {nombre:'Grebas del titán',          emoji:'🥾', ranura:'piernas', rareza:4, efecto:{dps:0.18}},
  elixirReal:    {nombre:'Elixir real',              emoji:'🧪', ranura:'pocion',  rareza:4, efecto:{jefe:8}},
  // --- Mítico ---
  coronaRey:     {nombre:'Corona del rey caído',      emoji:'👑', ranura:'cabeza',  rareza:5, efecto:{clic:0.25}},
  armaduraDragon:{nombre:'Armadura de dragón',        emoji:'🐲', ranura:'torso',   rareza:5, efecto:{dps:0.25}},
  corazonMontana:{nombre:'Corazón de la montaña',     emoji:'🗻', ranura:'cuello',  rareza:5, efecto:{furia:0.50}},
  selloReal:     {nombre:'Anillo de sello real',      emoji:'💍', ranura:'manoDer', rareza:5, efecto:{oro:0.25}},
  filoOcaso:     {nombre:'Filo del ocaso',            emoji:'⚔️', ranura:'arma',    rareza:5, efecto:{clic:0.30}}
};

// Super potenciadores: al equipar todas las piezas, bono extra
const CONJUNTOS = [
  {nombre:'🐻 Piel del Oso',              piezas:['amuletoGarra','jubonOso'], bonus:{dps:0.10}, texto:'+10% daño/s'},
  {nombre:'🗝️ Gremio del Ladrón',         piezas:['mascaraLadron','botasLadron','anilloLadron'], bonus:{oro:0.15}, texto:'+15% oro'},
  {nombre:'🪓 Ejecución del Verdugo',     piezas:['hachaVerdugo','guanteVerdugo'], bonus:{crit:8}, texto:'Golpe crítico +8x'},
  {nombre:'⚗️ Laboratorio del Alquimista',piezas:['amuletoAlquimista','elixirReal'], bonus:{furia:0.25, jefe:6}, texto:'+25% duración de Furia y +6 s contra jefes'},
  {nombre:'👑 Derecho del Rey',           piezas:['coronaRey','selloReal','corazonMontana'], bonus:{clic:0.10, oro:0.10}, texto:'+10% daño por clic y +10% oro'}
];

// ===== ESTADO Y GUARDADO =====
const inicial = () => ({oro:0, piso:1, bajas:0, niveles:{}, legado:0, inventario:[], equipado:{}});
let s = inicial();
try { Object.assign(s, JSON.parse(localStorage.getItem(CLAVE))); } catch (e) {}
if (!Array.isArray(s.inventario)) s.inventario = [];
if (!s.equipado || typeof s.equipado !== 'object') s.equipado = {};
// Saneamiento: descarta entradas corruptas de partidas guardadas
s.inventario = s.inventario.filter(id => ITEMS[id]);
for (const ranura in s.equipado) if (!ITEMS[s.equipado[ranura]]) delete s.equipado[ranura];
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(s)); } catch (e) {} };

// Estado temporal (no se guarda)
let enemigo, tiempoJefe = 0, furia = 0;
const espera = {golpe:0, furia:0};

// ===== CÁLCULOS =====
const $ = id => document.getElementById(id);
const num = n => Intl.NumberFormat('es', {notation:'compact', maximumFractionDigits:1}).format(n);
const nivel = id => s.niveles[id] || 0;
const coste = m => Math.ceil(m.coste * 1.15 ** nivel(m.id));
const bonoLegado = () => 1 + s.legado * 0.25;
const avisar = (texto, color) => { const m = $('mensaje'); m.textContent = texto; m.style.color = color || 'var(--antorcha)'; };
const esJefe = () => s.piso % 10 === 0;
const nombreRanura = id => (RANURAS.find(r => r.id === id) || {}).nombre || id;

// Suma de potenciadores pasivos: equipo equipado + conjuntos completos
function pasivas() {
  const p = {clic:0, dps:0, oro:0, crit:0, furia:0, jefe:0};
  for (const ranura in s.equipado) {
    const it = ITEMS[s.equipado[ranura]];
    if (!it) continue;
    for (const k in it.efecto) p[k] += it.efecto[k];
  }
  const equipados = new Set(Object.values(s.equipado));
  for (const c of CONJUNTOS) {
    if (c.piezas.every(id => equipados.has(id))) {
      for (const k in c.bonus) p[k] += c.bonus[k];
    }
  }
  return p;
}

const dañoClic = () => (1 + MEJORAS.reduce((t, m) => t + m.clic * nivel(m.id), 0)) * bonoLegado() * (1 + pasivas().clic);
const dps = () => MEJORAS.reduce((t, m) => t + m.dps * nivel(m.id), 0) * bonoLegado() * (1 + pasivas().dps) * (furia > 0 ? 3 : 1);

const TEXTO_EFECTO = {
  clic: v => `+${Math.round(v * 100)}% daño por clic`,
  dps:  v => `+${Math.round(v * 100)}% daño/s`,
  oro:  v => `+${Math.round(v * 100)}% oro`,
  furia:v => `+${Math.round(v * 100)}% duración de Furia`,
  jefe: v => `+${v} s contra jefes`,
  crit: v => `Golpe crítico +${v}x`
};
const textoEfecto = efecto => Object.entries(efecto).map(([k, v]) => TEXTO_EFECTO[k](v)).join(' · ');

// ===== COMBATE =====
function nuevoEnemigo() {
  const max = Math.ceil(VIDA_BASE * VIDA_POR_PISO ** (s.piso - 1) * (esJefe() ? VIDA_JEFE : 1));
  enemigo = {max, vida:max};
  tiempoJefe = esJefe() ? TIEMPO_JEFE + pasivas().jefe : 0;
  $('enemigo').textContent = esJefe() ? '🐉' : ENEMIGOS[Math.floor(Math.random() * ENEMIGOS.length)];
}

function elegirRareza(esJefeKill) {
  const pesos = RAREZAS.map(r => esJefeKill ? r.pesoJefe : r.peso);
  const total = pesos.reduce((a, b) => a + b, 0);
  let dado = Math.random() * total;
  for (let i = 0; i < pesos.length; i++) {
    dado -= pesos[i];
    if (dado <= 0) return i;
  }
  return pesos.length - 1;
}

// Dropeo de equipo: los jefes siempre sueltan algo; monstruos normales con PROB_DROP
function dropear(esJefeKill) {
  if (!esJefeKill && Math.random() > PROB_DROP) return;
  const r = elegirRareza(esJefeKill);
  const pool = Object.entries(ITEMS).filter(([, it]) => it.rareza === r);
  const [id, item] = pool[Math.floor(Math.random() * pool.length)];
  if (s.inventario.length >= MAX_INV) {
    // Inventario lleno: el objeto se vende automáticamente por oro
    s.oro += VENTA[r];
    avisar(`Inventario lleno: ${item.emoji} ${item.nombre} se vendió por ${num(VENTA[r])} de oro.`, RAREZAS[r].color);
    guardar();
    return;
  }
  s.inventario.push(id);
  avisar(`¡Botín! ${item.emoji} ${item.nombre} (${RAREZAS[r].nombre})`, RAREZAS[r].color);
  guardar();
}

function dañar(cantidad) {
  enemigo.vida -= cantidad;
  if (enemigo.vida > 0) return;
  const eraJefe = esJefe();
  s.oro += Math.ceil(enemigo.max * ORO_POR_VIDA * (1 + pasivas().oro));
  dropear(eraJefe);
  if (eraJefe) {
    s.piso++;
    s.bajas = 0;
  } else if (++s.bajas >= ENEMIGOS_POR_PISO) {
    s.piso++;
    s.bajas = 0;
  }
  nuevoEnemigo();
}

// ===== EQUIPO =====
function equipar(id) {
  const it = ITEMS[id];
  const i = s.inventario.indexOf(id);
  if (!it || i < 0) return;
  s.inventario.splice(i, 1);
  const anterior = s.equipado[it.ranura];
  if (anterior) s.inventario.push(anterior);
  s.equipado[it.ranura] = id;
  guardar();
}

function desequipar(ranura) {
  const id = s.equipado[ranura];
  if (!id) return;
  delete s.equipado[ranura];
  s.inventario.push(id);
  guardar();
}

function resumenPasivas(p) {
  const partes = [];
  if (p.clic)  partes.push(`+${Math.round(p.clic * 100)}% clic`);
  if (p.dps)   partes.push(`+${Math.round(p.dps * 100)}% daño/s`);
  if (p.oro)   partes.push(`+${Math.round(p.oro * 100)}% oro`);
  if (p.crit)  partes.push(`crítico +${p.crit}x`);
  if (p.furia) partes.push(`furia +${Math.round(p.furia * 100)}%`);
  if (p.jefe)  partes.push(`+${p.jefe}s vs jefes`);
  return partes.length ? 'Pasivas: ' + partes.join(' · ') : 'Sin pasivas: los monstruos sueltan equipo al azar.';
}

// Dibuja las ranuras con forma de cuerpo:
// armas a los extremos, cabeza arriba con el cuello al lado,
// torso con brazos, piernas con manos y poción abajo.
function pintarRanuras() {
  const cont = $('slots');
  cont.innerHTML = '';
  for (const r of RANURAS) {
    const casilla = document.createElement('div');
    casilla.className = 'slot';
    if (r.id === 'arma' || r.id === 'arma2') casilla.classList.add('slot--larga');
    casilla.style.gridArea = r.id;

    const etiqueta = document.createElement('small');
    etiqueta.className = 'slot__nombre';
    etiqueta.textContent = r.nombre;

    const caja = document.createElement('button');
    caja.className = 'slot__caja';
    const idItem = s.equipado[r.id];
    if (idItem) {
      const it = ITEMS[idItem];
      caja.classList.add('r' + it.rareza);
      caja.textContent = it.emoji;
      caja.title = `${it.nombre} (${RAREZAS[it.rareza].nombre}) — ${textoEfecto(it.efecto)}. Toca para quitarlo.`;
      caja.onclick = () => { desequipar(r.id); pintarEquipo(); pintar(); };
    } else {
      if (SILUETAS[r.id]) {
        const silueta = document.createElement('span');
        silueta.className = 'silueta';
        silueta.textContent = SILUETAS[r.id];
        caja.appendChild(silueta);
      }
      caja.disabled = true;
      caja.title = 'Ranura vacía';
    }
    casilla.append(etiqueta, caja);
    cont.appendChild(casilla);
  }
}

// Inventario: cuadrícula de MAX_INV celdas (8 x 4), un objeto por celda
function pintarInventario() {
  const cont = $('inventario');
  cont.innerHTML = '';
  for (let i = 0; i < MAX_INV; i++) {
    let celda;
    if (i < s.inventario.length) {
      const id = s.inventario[i];
      const it = ITEMS[id];
      celda = document.createElement('button');
      celda.className = 'inv-celda r' + it.rareza;
      celda.textContent = it.emoji;
      celda.title = `${it.nombre} (${RAREZAS[it.rareza].nombre}) — ${textoEfecto(it.efecto)} — Ranura: ${nombreRanura(it.ranura)}. Toca para equipar.`;
      celda.onclick = () => { equipar(id); pintarEquipo(); pintar(); };
    } else {
      celda = document.createElement('div');
      celda.className = 'inv-celda inv-celda--vacia';
    }
    cont.appendChild(celda);
  }
}

function pintarConjuntos() {
  const cont = $('conjuntos');
  cont.innerHTML = '';
  const equipados = new Set(Object.values(s.equipado));
  for (const c of CONJUNTOS) {
    const activo = c.piezas.every(id => equipados.has(id));
    const div = document.createElement('div');
    div.className = 'conjunto' + (activo ? ' activo' : '');
    const piezas = c.piezas.map(id => {
      const tiene = equipados.has(id);
      return `<span class="${tiene ? 'pieza-ok' : 'pieza-falta'}">${tiene ? '✓' : '✗'} ${ITEMS[id].nombre}</span>`;
    }).join(' · ');
    div.innerHTML = `<b>${activo ? '★ ' : ''}${c.nombre}</b> <small>${c.texto}</small><br>${piezas}`;
    cont.appendChild(div);
  }
}

function pintarEquipo() {
  $('equipoPasivas').textContent = resumenPasivas(pasivas());
  pintarRanuras();
  pintarInventario();
  pintarConjuntos();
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
  $('botin').textContent = resumenPasivas(pasivas());
  $('retiro').disabled = s.piso < PISO_RETIRO;
  $('retiro').textContent = s.piso < PISO_RETIRO
    ? `Retirarse (desde el piso ${PISO_RETIRO}). Legado: ${s.legado}`
    : `Retirarse y ganar ${Math.floor(s.piso / 10)} de legado`;
}

// ===== EVENTOS =====
$('enemigo').onclick = () => { dañar(dañoClic()); pintar(); };
$('golpe').onclick = () => { if (espera.golpe > 0) return; espera.golpe = GOLPE_ESPERA; dañar(dañoClic() * (CRIT_BASE + pasivas().crit)); pintar(); };
$('furia').onclick = () => { if (espera.furia > 0) return; espera.furia = FURIA_ESPERA; furia = FURIA_BASE * (1 + pasivas().furia); pintar(); };

$('abrirEquipo').onclick = () => { pintarEquipo(); $('dlgEquipo').showModal(); };

$('retiro').onclick = () => {
  s = {...inicial(), legado: s.legado + Math.floor(s.piso / 10)};
  furia = espera.golpe = espera.furia = 0;
  nuevoEnemigo(); guardar(); pintar();
  avisar('Tu heredero toma la espada. Conserva el legado; el equipo queda en la cripta familiar.');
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

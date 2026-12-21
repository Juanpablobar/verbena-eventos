'use strict';
const $ = id => document.getElementById(id);
const foto = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format`;
const pesos = n => '$' + Math.round(n).toLocaleString('es-MX');

/* ---------- Datos del lugar: edita aquí textos, cupos y precios ---------- */
const ESPACIOS = [
  { id: 'patio', nombre: 'Patio Bugambilia', renta: 38000, max: 180, foto: '1519225421980-715cb0215aed',
    alt: 'Mesa larga con mantel blanco y flores silvestres al aire libre',
    texto: 'El corazón de la casa: cantera, bugambilias y cielo abierto. Se llena de guirnaldas al caer la tarde y se cubre con velaria si llueve.',
    cupo: { Banquete: 180, Coctel: 240, Ceremonia: 200 } },
  { id: 'salon', nombre: 'Salón Candil', renta: 52000, max: 350, foto: '1519167758481-83f550bb49b3',
    alt: 'Salón amplio con candiles de cristal y mesas redondas con sillas doradas',
    texto: 'Techos altos, candiles de cristal y pista al centro. Tiene clima y aislamiento acústico, para que la banda toque hasta el final.',
    cupo: { Banquete: 350, Coctel: 450, Ceremonia: 400 } },
  { id: 'jardin', nombre: 'Jardín del Quiosco', renta: 29000, max: 120, foto: '1523438885200-e635ba2c371e',
    alt: 'Quiosco de columnas con flores rosas y sillas blancas en un jardín',
    texto: 'Un quiosco de columnas entre árboles, ideal para ceremonias y comidas largas. Es el espacio más tranquilo y el más íntimo.',
    cupo: { Banquete: 120, Coctel: 160, Ceremonia: 140 } }
];
const FIESTAS = [
  ['Bodas', '1469371670807-013ccf25f16a', 'Pasillo de ceremonia con arreglos de rosas blancas y rosas', 'Ceremonia en el jardín, cena en el patio y baile en el salón, sin que nadie tenga que moverse en coche.'],
  ['Cumpleaños', '1530103862676-de8c9debad1d', 'Globos de colores flotando junto al techo', 'Desde una comida de veinte personas hasta la fiesta grande de los cincuenta.'],
  ['XV años', '1511795409834-ef04bbd61622', 'Mesa de madera con un centro de flores naranjas y rojas', 'Ensayos del vals en la pista, suite para arreglarse y una entrada que se recuerda.'],
  ['Empresas y graduaciones', '1527529482837-4698179dc6ce', 'Invitados brindando bajo guirnaldas de luz', 'Cenas de fin de año, lanzamientos y generaciones completas, con factura y montaje a tu medida.']
];
const EXTRAS = [
  { id: 'banquete', nombre: 'Banquete', pp: 620 },
  { id: 'barra', nombre: 'Barra libre', pp: 280 },
  { id: 'flores', nombre: 'Flores', pp: 140 },
  { id: 'dj', nombre: 'DJ y pista', fijo: 9500 }
];

/* ---------- Ilustración del patio ---------- */
{
  let semilla = 7;
  const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
  const v = (n, extra = '') => `style="fill:var(--${n})" ${extra}`;
  const FLAG = 'M-28 0H28V50a7 7 0 0 1-14 0a7 7 0 0 1-14 0a7 7 0 0 1-14 0a7 7 0 0 1-14 0ZM0 9a5 5 0 1 0 .01 0ZM-10 18a5 5 0 1 0 .01 0ZM10 18a5 5 0 1 0 .01 0ZM-6 29a5 5 0 1 0 .01 0ZM6 29a5 5 0 1 0 .01 0ZM-20 32l4 5-4 5-4-5ZM20 32l4 5-4 5-4-5Z';
  const COL = ['#ff5c93', '#ffc52e', '#fff', '#0d7a5f', '#ff6b2c'];
  const punto = (a, c, b, t) => [0, 1].map(k => (1 - t) ** 2 * a[k] + 2 * (1 - t) * t * c[k] + t * t * b[k]);

  const cuerda = (a, c, b, n, dibujar) => {
    let s = `<path d="M${a}Q${c} ${b}" fill="none" stroke="#4b0a2a" stroke-width="2.5"/>`;
    for (let i = 0; i < n; i++) s += dibujar(punto(a, c, b, (i + .5) / n), i);
    return s;
  };
  const bandera = ([x, y], i) => `<g transform="translate(${x} ${y})"><path class="flag" style="animation-delay:${-i * .37}s" fill="${COL[i % 5]}" fill-rule="evenodd" d="${FLAG}"/></g>`;
  const foco = ([x, y]) => `<circle cx="${x}" cy="${y + 12}" r="26" style="fill:var(--bulb);fill-opacity:calc(var(--halo)*.6)"/><circle cx="${x}" cy="${y + 11}" r="8" ${v('bulb')}/>`;

  const arco = (x, w, top) => {
    const r = w / 2, d = (o) => `M${x - r + o} 872V${top + r}a${r - o} ${r - o} 0 0 1 ${2 * (r - o)} 0V872Z`;
    return `<path d="${d(-13)}" ${v('trim')}/><path d="${d(0)}" ${v('wall2')}/><path d="M${x - r + 16} 872V${top + r + 8}a${r - 8} ${r - 8} 0 0 1 ${w - 16} 0V872Z" ${v('in')}/>`;
  };
  const mata = (cx, cy, rx, ry, n) => {
    let s = '';
    for (const [col, dy, k] of [['#0d6b54', 14, .5], ['#c9185f', 6, 1], ['#ff4d8d', -4, .8], ['#ff9dbf', -12, .35]])
      for (let i = 0; i < n * k; i++) {
        const a = rnd() * 6.283, q = Math.sqrt(rnd());
        s += `<circle cx="${(cx + Math.cos(a) * q * rx).toFixed()}" cy="${(cy + dy + Math.sin(a) * q * ry).toFixed()}" r="${(9 + rnd() * 13).toFixed()}" fill="${col}"/>`;
      }
    return s;
  };

  let s = `<defs><linearGradient id="cielo" x2="0" y2="1"><stop style="stop-color:var(--s1)"/><stop offset=".75" style="stop-color:var(--s2)"/></linearGradient></defs>
  <rect width="1600" height="1000" fill="url(#cielo)"/>
  <circle class="orb" cx="1210" cy="400" r="105" ${v('orb')}/>
  <path d="M0 610C180 500 330 520 520 580S860 470 1080 540S1420 470 1600 550V900H0Z" ${v('hill')}/>
  <g ${v('hill2')}><path d="M0 660C200 590 380 600 600 640S1100 580 1600 640V900H0Z"/>
  <path transform="translate(1030 0)" d="M300 640V520h20v-22q0-34 34-40v-16h6v16q34 6 34 40v22h20v120ZM440 640V480q0-26 18-34q18 8 18 34v160Z"/></g>`;
  // Fachada
  s += `<path d="M0 632H540V610Q590 604 612 572Q650 536 720 540Q760 500 800 498Q840 500 880 540Q950 536 988 572Q1010 604 1060 610V632H1600V880H0Z" ${v('wall')}/>
  <path d="M0 622H540V600Q586 594 606 564Q648 526 716 530Q756 488 800 486Q844 488 884 530Q952 526 994 564Q1014 594 1060 600V622H1600V640H1052V620Q1000 612 980 580Q946 546 876 552Q836 512 800 510Q764 512 724 552Q654 546 620 580Q600 612 548 620V640H0Z" ${v('trim')}/>`;
  s += `<g transform="translate(800 592)"><circle r="34" ${v('trim')}/><circle r="26" ${v('in')}/></g>`;
  for (const x of [80, 230, 380, 1220, 1370, 1520]) s += arco(x, 108, 684);
  for (const x of [630, 800, 970]) s += arco(x, 124, 660);
  s += `<path d="M0 872H1600V1000H0Z" ${v('floor')}/><path d="M0 872H1600V886H0Z" ${v('floor2')}/>`;
  for (let i = -9; i <= 9; i++) s += `<path d="M${800 + i * 100} 886L${800 + i * 190} 1000h5L${803 + i * 100} 886Z" ${v('floor2')}/>`;
  // Macetas
  for (const x of [505, 1095]) s += `<path d="M${x - 5} 850V770h10v80Z" fill="#5a1a2c"/><circle cx="${x}" cy="750" r="46" fill="#0d6b54"/><circle cx="${x - 10}" cy="740" r="34" fill="#17906f"/>${[[-22, 8], [10, -16], [20, 18], [-6, 26], [-20, -20]].map(([a, b]) => `<circle cx="${x + a}" cy="${750 + b}" r="7" fill="#ffc52e"/>`).join('')}<path d="M${x - 34} 836h68l-10 58h-48Z" fill="#ff6b2c"/><path d="M${x + 6} 836h28l-10 58h-22Z" fill="#d94a1c"/>`;
  s += mata(60, 640, 190, 62, 90) + mata(1550, 636, 180, 66, 90) + mata(420, 634, 90, 26, 30) + mata(1180, 632, 80, 24, 26);
  // Cuerdas de luces y papel picado
  s += cuerda([-20, 470], [390, 660], [800, 486], 14, foco) + cuerda([800, 486], [1210, 660], [1620, 470], 14, foco);
  s += cuerda([-20, 560], [800, 760], [1620, 560], 25, bandera);
  // Mesa
  for (let i = 0; i < 9; i++) { const x = 560 + i * 60; s += `<path d="M${x - 17} 870V800q0-12 17-12t17 12v70Z" fill="#ffc52e"/><path d="M${x - 9} 846v-38h18v38Z" fill="#d98f12"/>`; }
  s += `<path d="M500 846H1100L1118 916Q1080 926 1040 916T960 916T880 916T800 916T720 916T640 916T560 916T482 916Z" ${v('cloth2')}/><path d="M506 834H1094L1106 860Q800 872 494 860Z" ${v('cloth')}/>`;
  for (let i = 0; i < 7; i++) {
    const x = 560 + i * 80;
    s += i % 2 ? `<circle cx="${x}" cy="806" r="26" style="fill:var(--bulb);fill-opacity:var(--halo)"/><path d="M${x - 4} 842v-28h8v28Z" fill="#fff"/><path d="M${x} 798q8 9 0 15q-8-6 0-15Z" fill="#ff8a1f"/>`
      : `<path d="M${x - 10} 842l-3-20h26l-3 20Z" fill="#0d7a5f"/>` + [[-16, 814, '#ff5c93'], [0, 803, '#fff'], [16, 813, '#ff6b2c'], [-5, 818, '#ffc52e'], [8, 820, '#ff5c93']].map(([a, y, c]) => `<circle cx="${x + a}" cy="${y}" r="11" fill="${c}"/>`).join('');
  }
  $('scene').innerHTML = s;
}
document.querySelectorAll('[name=h]').forEach(r => r.addEventListener('change', () => { $('inicio').dataset.h = r.value; }));

/* ---------- Menú ---------- */
const abrir = si => { $('menu').classList.toggle('open', si); $('menuBtn').setAttribute('aria-expanded', si); };
$('menuBtn').onclick = () => abrir(!$('menu').classList.contains('open'));
$('menu').onclick = e => { if (e.target.closest('a')) abrir(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

/* ---------- Espacios ---------- */
$('panels').innerHTML = ESPACIOS.map((e, i) => `<button type="button" data-i="${i}"><img src="${foto(e.foto, 1300)}" alt="${e.alt}" loading="lazy"><span>${e.nombre}</span></button>`).join('');
const verEspacio = i => {
  const e = ESPACIOS[i];
  [...$('panels').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $('detail').innerHTML = `<div><p>${e.texto}</p><p><b>Renta desde ${pesos(e.renta * .8)}</b> de domingo a jueves</p></div><div>` +
    Object.entries(e.cupo).map(([k, n]) => `<div class="bar"><span>${k}</span><i style="--w:${n / 4.5}%"></i><b>${n}</b></div>`).join('') + '<span class="fine">Cupo máximo de personas según el montaje</span></div>';
};
$('panels').onclick = e => { const b = e.target.closest('button'); if (b) verEspacio(+b.dataset.i); };
verEspacio(0);

$('mosaic').innerHTML = FIESTAS.map(([t, id, alt, p]) => `<article><div><img src="${foto(id, 1100)}" alt="${alt}" loading="lazy"></div><h3>${t}</h3><p>${p}</p></article>`).join('');

/* ---------- Planeador ---------- */
$('optsEsp').innerHTML = ESPACIOS.map((e, i) => `<label><input type="radio" name="esp" id="esp-${e.id}" value="${i}" ${i ? '' : 'checked'}><span>${e.nombre}<small>hasta ${e.max} personas</small></span></label>`).join('');
$('optsExt').innerHTML = EXTRAS.map((x, i) => `<label><input type="checkbox" id="ext-${x.id}" value="${i}" ${i < 2 ? 'checked' : ''}><span>${x.nombre}<small>${x.pp ? pesos(x.pp) + ' por persona' : pesos(x.fijo)}</small></span></label>`).join('');

const hoy = new Date();
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
$('fecha').min = iso(hoy);

const LUGARES = [];
for (let f = 0; f < 6; f++) for (let c = 0; c < 8; c++)
  if (!(c > 1 && c < 6 && f > 1 && f < 4)) LUGARES.push([48 + c * 72, 45 + f * 66]);
LUGARES.sort((a, b) => Math.hypot(a[0] - 300, a[1] - 210) - Math.hypot(b[0] - 300, b[1] - 210));

let resumen = '';
const actualizar = () => {
  const n = +$('inv').value;
  $('invOut').textContent = n;
  const radios = [...document.querySelectorAll('[name=esp]')];
  radios.forEach((r, i) => { r.disabled = ESPACIOS[i].max < n; });
  if (radios.find(r => r.checked).disabled) radios.filter(r => !r.disabled)[0].checked = true;
  const e = ESPACIOS[+radios.find(r => r.checked).value];

  const fecha = $('fecha').value;
  const d = fecha ? new Date(fecha + 'T12:00') : null;
  const dia = d ? d.getDay() : 6;
  const factor = dia === 6 ? 1 : dia === 5 ? .9 : .8;
  const lineas = [['Renta de ' + e.nombre, e.renta * factor]];
  document.querySelectorAll('#optsExt :checked').forEach(c => { const x = EXTRAS[+c.value]; lineas.push([x.nombre, x.fijo || x.pp * n]); });
  const total = lineas.reduce((t, l) => t + l[1], 0);
  $('lines').innerHTML = lineas.map(([a, b]) => `<div class="line"><span>${a}</span><span>${pesos(b)}</span></div>`).join('');
  $('total').textContent = pesos(total);
  $('nota').textContent = !d ? 'Tarifa de sábado. Elige fecha: los viernes la renta baja 10% y de domingo a jueves, 20%.'
    : factor === 1 ? 'Tarifa de sábado.' : `Ya incluye ${factor === .9 ? '10' : '20'}% menos en la renta por el día que elegiste.`;

  // Plano: mesas de 10 alrededor de la pista
  const mesas = Math.ceil(n / 10);
  let s = '<rect x="164" y="152" width="272" height="116" rx="18" fill="#ffc52e"/><text x="300" y="217" text-anchor="middle" font-size="22" font-weight="700" fill="#4b0a2a">Pista de baile</text>';
  for (let m = 0; m < mesas; m++) {
    const [x, y] = LUGARES[m], sillas = Math.min(10, n - m * 10);
    for (let k = 0; k < sillas; k++) { const a = k / sillas * 6.283; s += `<circle cx="${(x + Math.cos(a) * 23).toFixed(1)}" cy="${(y + Math.sin(a) * 23).toFixed(1)}" r="4.6" fill="#ff6b2c"/>`; }
    s += `<circle cx="${x}" cy="${y}" r="15.5" fill="#4b0a2a"/>`;
  }
  $('plano').innerHTML = s;
  $('planoCap').textContent = `${mesas} mesas para ${n} invitados en ${e.nombre}. Acomodo ilustrativo.`;

  resumen = `Hola, quiero cotizar en Verbena:\n${$('tipo').value} para ${n} invitados\n` +
    (d ? `Fecha: ${d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}\n` : '') +
    lineas.map(([a, b]) => `- ${a}: ${pesos(b)}`).join('\n') + `\nTotal estimado: ${pesos(total)} MXN`;
  // Para recibir los mensajes, pon tu número: https://wa.me/52XXXXXXXXXX?text=
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(resumen);
};
$('form').addEventListener('input', actualizar);
$('form').addEventListener('submit', e => e.preventDefault());
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(resumen); $('copy').textContent = 'Resumen copiado'; }
  catch { $('copy').textContent = 'No se pudo copiar'; }
  setTimeout(() => { $('copy').textContent = 'Copiar resumen'; }, 2200);
};
actualizar();

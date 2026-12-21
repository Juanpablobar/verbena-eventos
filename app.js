'use strict';
const $ = id => document.getElementById(id);
const foto = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format`;
const pesos = n => '$' + Math.round(n).toLocaleString('es-MX');

/* ---------- Datos del lugar: edite aquí textos, cupos y precios ---------- */
const ESPACIOS = [
  { nombre: 'Salón Candil', en: 'el Salón Candil', renta: 52000, max: 350, coctel: 450, foto: '1519167758481-83f550bb49b3',
    alt: 'Salón con candiles de cristal y mesas redondas vestidas',
    texto: 'Techos altos, candiles de cristal y pista central. Climatizado y con aislamiento acústico para que la música acompañe toda la noche.' },
  { nombre: 'Patio Bugambilia', en: 'el Patio Bugambilia', renta: 38000, max: 180, coctel: 240, foto: '1522413452208-996ff3f3e740',
    alt: 'Mesa de madera con guía de follaje, velas y platos blancos',
    texto: 'Arcos de cantera a cielo abierto, en el centro de la casa. Es el lugar natural para una cena larga al caer la tarde.' },
  { nombre: 'Jardín del Quiosco', en: 'el Jardín del Quiosco', renta: 29000, max: 120, coctel: 160, foto: '1523438885200-e635ba2c371e',
    alt: 'Quiosco de columnas con flores y sillas blancas en un jardín',
    texto: 'Un quiosco de columnas entre árboles. El más reservado de los tres, pensado para ceremonias y comidas íntimas.' }
];
const RECEPCIONES = [
  ['Bodas', '1550005809-91ad75fb315f', 'Novia con ramo de rosas claras y eucalipto junto al novio', 'Ceremonia, cena y baile en una misma casa.'],
  ['Quince años', '1511795409834-ef04bbd61622', 'Mesa de madera con centro de flores y copas', 'Ensayo de vals en pista y suite para la familia.'],
  ['Aniversarios', '1414235077428-338989a2e8c0', 'Plato servido en una mesa con copas de vino', 'Cenas de veinte personas o celebraciones mayores.'],
  ['Cenas de empresa', '1510812431401-41d2bd2722f3', 'Brindis con copas de vino tinto', 'Fin de año, reconocimientos y lanzamientos, con factura.']
];
const EXTRAS = [
  { id: 'banquete', nombre: 'Banquete', pp: 620, on: true },
  { id: 'barra', nombre: 'Barra libre', pp: 280, on: true },
  { id: 'flores', nombre: 'Arreglos florales', pp: 140 },
  { id: 'musica', nombre: 'Música y pista', fijo: 9500 }
];

$('espacios').innerHTML = ESPACIOS.map(e => `<article class="space"><img src="${foto(e.foto, 1700)}" alt="${e.alt}" loading="lazy"><div><h2>${e.nombre}</h2><p>${e.texto}</p><dl>
  <div><dt>Banquete</dt><dd>hasta ${e.max} personas</dd></div><div><dt>Coctel</dt><dd>hasta ${e.coctel} personas</dd></div><div><dt>Renta en sábado</dt><dd>${pesos(e.renta)}</dd></div></dl></div></article>`).join('');
$('recs').innerHTML = RECEPCIONES.map(([t, id, alt, p]) => `<article><img src="${foto(id, 800)}" alt="${alt}" loading="lazy"><h3>${t}</h3><p>${p}</p></article>`).join('');
$('espacio').innerHTML = ESPACIOS.map((e, i) => `<option value="${i}">${e.nombre}</option>`).join('');
$('extras').innerHTML = EXTRAS.map((x, i) => `<label for="ext-${x.id}"><input type="checkbox" id="ext-${x.id}" value="${i}" ${x.on ? 'checked' : ''}>${x.nombre}</label>`).join('');

/* ---------- Menú ---------- */
const abrir = si => { $('menu').classList.toggle('open', si); $('menuBtn').setAttribute('aria-expanded', si); };
$('menuBtn').onclick = () => abrir(!$('menu').classList.contains('open'));
$('menu').onclick = e => { if (e.target.closest('a')) abrir(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

/* ---------- Cotización ---------- */
const hoy = new Date();
$('fecha').min = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
let resumen = '';
const actualizar = () => {
  const n = Math.min(350, Math.max(20, Math.round(+$('inv').value) || 20));
  let i = +$('espacio').value, aviso = '';
  [...$('espacio').options].forEach((o, k) => { o.disabled = ESPACIOS[k].max < n; });
  if (ESPACIOS[i].max < n) {
    aviso = `${ESPACIOS[i].nombre} recibe hasta ${ESPACIOS[i].max} personas en banquete. Le proponemos el Salón Candil.`;
    i = 0; $('espacio').value = 0;
  }
  if (+$('inv').value !== n) aviso = `Recibimos de 20 a 350 invitados. La propuesta considera ${n}.`;
  $('msg').textContent = aviso;
  const e = ESPACIOS[i], d = $('fecha').value ? new Date($('fecha').value + 'T12:00') : null;
  const dia = d ? d.getDay() : 6, factor = dia === 6 ? 1 : dia === 5 ? .9 : .8;
  const lineas = [[`Renta de ${e.nombre}`, e.renta * factor]];
  document.querySelectorAll('#extras :checked').forEach(c => { const x = EXTRAS[+c.value]; lineas.push([x.pp ? `${x.nombre}, ${pesos(x.pp)} por persona` : x.nombre, x.fijo || x.pp * n]); });
  const total = lineas.reduce((t, l) => t + l[1], 0);
  const nombre = $('nombre').value.trim(), tipo = $('tipo').value;
  const cuando = d ? 'el ' + d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '') : 'en la fecha que usted elija';

  $('saludo').textContent = nombre ? `Propuesta para ${nombre}` : 'Propuesta para su recepción';
  $('cuerpo').textContent = `${tipo} para ${n} invitados en ${e.en}, ${cuando}.`;
  $('lineas').innerHTML = lineas.map(([a, b]) => `<tr><td>${a}</td><td>${pesos(b)}</td></tr>`).join('');
  $('total').textContent = pesos(total);
  $('nota').textContent = !d ? 'Tarifa de sábado. En viernes la renta es 10% menor y de domingo a jueves, 20%.'
    : factor === 1 ? 'Tarifa de sábado, sujeta a disponibilidad.' : `La renta ya considera ${factor === .9 ? 10 : 20}% menos por el día elegido. Sujeta a disponibilidad.`;
  resumen = `Buen día. Solicito cotización en Verbena.\n${nombre ? `Nombre: ${nombre}\n` : ''}${$('cuerpo').textContent}\n` +
    lineas.map(([a, b]) => `- ${a}: ${pesos(b)}`).join('\n') + `\nTotal estimado: ${pesos(total)} MXN`;
  // Para recibir los mensajes, ponga su número: https://wa.me/52XXXXXXXXXX?text=
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(resumen);
};
$('form').addEventListener('input', e => { if (e.target.id !== 'inv') actualizar(); });
$('inv').addEventListener('input', () => { const v = +$('inv').value; if (v >= 20 && v <= 350) actualizar(); });
$('inv').addEventListener('change', () => { actualizar(); $('inv').value = Math.min(350, Math.max(20, Math.round(+$('inv').value) || 20)); });
$('form').addEventListener('submit', e => e.preventDefault());
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(resumen); $('copy').textContent = 'Propuesta copiada'; }
  catch { $('copy').textContent = 'No se pudo copiar'; }
  setTimeout(() => { $('copy').textContent = 'Copiar propuesta'; }, 2200);
};
actualizar();

// Personaliza la muestra con los datos del enlace: #n=Nombre&c=Ciudad&t=Telefono
// Van despues de # para que no lleguen al servidor. Siempre se escriben como texto, nunca como HTML.
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const nombreBase = document.body.dataset.nombre;
function personalizar() {
  const p = new URLSearchParams(location.hash.slice(1));
  const val = (k, def, max) => (p.get(k) || '').trim().slice(0, max) || def;
  const datos = { n: val('n', nombreBase, 60), c: val('c', 'San Juan', 40), t: val('t', '787-555-0100', 20) };
  for (const k in datos) $$(`[data-${k}]`).forEach(e => { e.textContent = datos[k]; });
  document.title = `${datos.n}, diseño de muestra`;
}
personalizar();
addEventListener('hashchange', personalizar);

if (self === top) {
  const barra = document.createElement('aside');
  barra.className = 'muestra';
  barra.innerHTML = '<span>Diseño de muestra hecho por Kuantis. Fotos, textos y horarios de ejemplo.</span><nav aria-label="Kuantis"><a>Ver otros estilos</a><a class="quiero" target="_blank" rel="noopener">Quiero esta página</a></nav>';
  const enlazar = () => {
    const p = new URLSearchParams(location.hash.slice(1));
    p.set('ver', document.body.dataset.id);
    $('a', barra).href = '../#' + p;
    const n = (p.get('n') || '').trim().slice(0, 60);
    $('.quiero', barra).href = 'https://wa.me/573001488001?text=' + encodeURIComponent(`Hola Jesus David, vi la muestra de página web${n ? ' de ' + n : ''} y me interesa.`);
  };
  enlazar(); addEventListener('hashchange', enlazar);
  document.body.prepend(barra);
}
const aviso = document.createElement('div');
aviso.className = 'aviso'; aviso.setAttribute('role', 'status');
document.body.append(aviso);
let reloj;
function avisar(texto) {
  aviso.textContent = texto; aviso.classList.add('ver');
  clearTimeout(reloj); reloj = setTimeout(() => aviso.classList.remove('ver'), 6000);
}
// data-wa="mensaje": lo que el cliente enviaria por WhatsApp en la pagina real
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wa]');
  if (b) avisar(`En su página, este botón abre su WhatsApp con el mensaje: «${b.dataset.wa}»`);
});
// Grupo de botones donde solo uno queda elegido
function elegir(botones, alElegir) {
  const marcar = b => { botones.forEach(x => x.setAttribute('aria-pressed', x === b)); alElegir(b); };
  botones.forEach(b => b.addEventListener('click', () => marcar(b)));
  marcar(botones.find(b => b.getAttribute('aria-pressed') === 'true') || botones[0]);
}

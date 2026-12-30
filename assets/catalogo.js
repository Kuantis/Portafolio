// Para agregar un diseño: crea disenos/<id>.html, su captura capturas/<id>.jpg y una linea aqui.
const CATALOGO = [
  { nicho: 'dental', titulo: 'Clínica dental', estilos: [
    { id: 'dental-agenda', nombre: 'Retrato', fondo: '#1C1310', tinta: '#F1E4DA', texto: 'Una sonrisa a pantalla completa y la cita escrita en una frase.' },
    { id: 'dental-tono', nombre: 'Luz', fondo: '#DDE6E1', tinta: '#22332F', texto: 'Blanco, verde profundo y mucho espacio. Sobria y clara.' },
    { id: 'dental-ritual', nombre: 'Ritual', fondo: '#1E3345', tinta: '#E9ECF3', texto: 'La calma de una marca de cuidado personal, para odontología preventiva.' }] },
  { nicho: 'estetica', titulo: 'Estética y spa', estilos: [
    { id: 'estetica-piel', nombre: 'Piel', fondo: '#C4948F', tinta: '#33100F', texto: 'Un rostro, un solo color y los tratamientos en fotografías.' },
    { id: 'estetica-jardin', nombre: 'Jardín', fondo: '#14201B', tinta: '#ECE9DC', texto: 'Un refugio entre plantas, con el menú de servicios en letra grande.' }] },
  { nicho: 'veterinaria', titulo: 'Veterinaria', estilos: [
    { id: 'veterinaria-amigos', nombre: 'Amigos', fondo: '#251A1D', tinta: '#F6E9DA', texto: 'Cercana y cálida, con la consulta explicada paso a paso.' }] },
  { nicho: 'fisio', titulo: 'Fisioterapia', estilos: [
    { id: 'fisio-mapa', nombre: 'Postura', fondo: '#DAD8D5', tinta: '#2B211C', texto: 'Luz natural y una imagen serena que transmite equilibrio.' }] },
  { nicho: 'psicologia', titulo: 'Psicología', estilos: [
    { id: 'psico-respira', nombre: 'Marea', fondo: '#12292E', tinta: '#F6E3DC', texto: 'Mar en calma y pocas palabras para dar el primer paso.' }] },
  { nicho: 'aire', titulo: 'Aire acondicionado', estilos: [
    { id: 'aire-termostato', nombre: 'Noche', fondo: '#E3E8EC', tinta: '#1D2730', texto: 'Vende el descanso, no el aparato. Tonos fríos y limpios.' }] },
  { nicho: 'plomeria', titulo: 'Plomería', estilos: [
    { id: 'plomero-tuberia', nombre: 'Grafito', fondo: '#23262A', tinta: '#EEECE7', texto: 'Grafito y latón, con consejos útiles mientras llega el plomero.' }] },
  { nicho: 'electricista', titulo: 'Electricista', estilos: [
    { id: 'electricista-panel', nombre: 'Lámpara', fondo: '#0C4A52', tinta: '#F4EFE4', texto: 'Una sola lámpara encendida y los trabajos en fotografías.' }] },
  { nicho: 'contratista', titulo: 'Remodelación', estilos: [
    { id: 'contratista-plano', nombre: 'Casa', fondo: '#151A1C', tinta: '#F3E9DC', texto: 'Una casa al anochecer y el proceso, del dibujo a la llave.' }] },
];

// Para agregar un diseño: crea disenos/<id>.html, su captura capturas/<id>.jpg y una linea aqui.
const CATALOGO = [
  { nicho: 'dental', titulo: 'Clínica dental', estilos: [
    { id: 'dental-agenda', nombre: 'Agenda', fondo: '#1D3BE0', tinta: '#FFFFFF', texto: 'El paciente escoge motivo, día y hora desde la primera pantalla.' },
    { id: 'dental-tono', nombre: 'Tono', fondo: '#4A0D22', tinta: '#FBE3E4', texto: 'Una guía de tonos para vender estética dental con elegancia.' }] },
  { nicho: 'estetica', titulo: 'Estética y spa', estilos: [
    { id: 'estetica-piel', nombre: 'Piel', fondo: '#743C33', tinta: '#FFEDE4', texto: 'La clienta dice qué quiere mejorar y recibe una recomendación.' },
    { id: 'estetica-jardin', nombre: 'Jardín', fondo: '#0F3A2E', tinta: '#E7DBFB', texto: 'Un menú de servicios en letra grande que cambia la foto al tocarlo.' }] },
  { nicho: 'veterinaria', titulo: 'Veterinaria', estilos: [
    { id: 'veterinaria-amigos', nombre: 'Amigos', fondo: '#3D9BD4', tinta: '#0A2B45', texto: 'La página cambia para perros o gatos y sugiere cuidados por edad.' }] },
  { nicho: 'fisio', titulo: 'Fisioterapia', estilos: [
    { id: 'fisio-mapa', nombre: 'Mapa', fondo: '#FF5A2B', tinta: '#13232E', texto: 'El paciente toca dónde le duele y ve cómo se trata.' }] },
  { nicho: 'psicologia', titulo: 'Psicología', estilos: [
    { id: 'psico-respira', nombre: 'Respira', fondo: '#C9D8EE', tinta: '#262B4D', texto: 'Recibe con un ejercicio de respiración antes de pedir la cita.' }] },
  { nicho: 'aire', titulo: 'Aire acondicionado', estilos: [
    { id: 'aire-termostato', nombre: 'Termostato', fondo: '#FF8A55', tinta: '#0C2233', texto: 'Toda la página se enfría cuando baja la temperatura.' }] },
  { nicho: 'plomeria', titulo: 'Plomería', estilos: [
    { id: 'plomero-tuberia', nombre: 'Tubería', fondo: '#0E4C8C', tinta: '#FFFFFF', texto: 'Pregunta qué pasó y dice qué hacer mientras llega el plomero.' }] },
  { nicho: 'electricista', titulo: 'Electricista', estilos: [
    { id: 'electricista-panel', nombre: 'Panel', fondo: '#FFC21A', tinta: '#1B1D27', texto: 'Los servicios son interruptores que van encendiendo la página.' }] },
  { nicho: 'contratista', titulo: 'Remodelación', estilos: [
    { id: 'contratista-plano', nombre: 'Plano', fondo: '#12449B', tinta: '#EAF2FF', texto: 'Se toca un cuarto del plano y aparece cómo podría quedar.' }] },
];

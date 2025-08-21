// data.js — versión limpia

/* ===== HOTSPOTS (puedes editar/añadir los tuyos) ===== */
window.HOTSPOTS = [
  { x: 19.2, y: 44.9, n: 1,  title: "Agencias",        text: "El módulo de agencias permite crear sucursales que pertenecen a una empresa y posteriormente a estas agencias se le asignaran equipos ya sea de validación o recarga. Los niveles 3 realizan el registro de sus agencias por medio de las APIs de interoperabilidad, sin embargo, el nivel 4 cuanta con estas funcionalidades."},
  { x: 19.2, y: 49.9, n: 2,  title: "Equipos",         text: "En el módulo de gestión de equipos se crean editan y eliminan los equipos del SIT, los cuales van a prestar el servicio a los usuarios ya sea de recarga, validación o consulta de saldo. Los niveles 3 debe de registrar sus equipos atreves del API de interoperabilidad, sin embargo, el nivel 4 cuenta con dichas funcionalidades."},
  { x: 19.2, y: 55.0, n: 3,  title: "ABT",             text: "Este módulo permite crear los diferentes perfiles a los que los usuarios van a poder acceder, si cumplen con los requisitos, estos perfiles cuentan con diferentes beneficios dentro del sistema." },

];

/* ===== BOTONES flotantes =====
   IMPORTANTE: El último objeto NO lleva coma al final.
*/
window.BUTTONS = [
  { x: 88, y: 89, label: "Manual", href: "manuales/MANUAL SIR Gestión ABT.pdf", target: "blank", variant: "ghost" },
  { x: 5.2, y: 44.9, label: "O",  href: "https://wilvar88.github.io/SIR-1/", target: "self", size: "w100h10", variant: "ghost" }, // Agencias
  { x: 5.2, y: 49.9, label: "O",  href: "https://wilvar88.github.io/SIR-Gesti-n-de-Equipos/", target: "self", size: "w100h10", variant: "ghost" }, // Equipos
  { x: 5.2, y: 55.0, label: "O",  href: "https://wilvar88.github.io/SIR-Men-ABT/", target: "self", size: "w100h10", variant: "ghost" }   // ABT 
 
];

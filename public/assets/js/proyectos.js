/* ==========================================================
   Lista de proyectos de la galería.
   Para agregar uno nuevo:
     1. Copia la carpeta proyectos/_plantilla a proyectos/<slug>
     2. Agrega una entrada aquí.
   "icono": sprite de assets/js/sprites.js.
   "abre": fecha (AAAA-MM-DD) desde la cual se puede abrir.
           Antes de esa fecha la tarjeta sale "sellada".
   ========================================================== */

window.PROYECTOS = [
  {
    slug: "navidad-2026",
    titulo: "Nochebuena",
    descripcion: "Algo especial para el 24 de diciembre.",
    icono: "vela",
    abre: "2026-12-24",
  },
  {
    slug: "cumpleanos",
    titulo: "Happy Birthday",
    descripcion: "",
    icono: "pastel",
    abre: "2027-01-01", // TODO: poner la fecha real de su cumpleaños
  },
];

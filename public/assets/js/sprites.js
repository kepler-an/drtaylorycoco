/* ==========================================================
   Sprites pixel art dibujados con texto.
   Cada carácter es un pixel; "." es transparente.
   Las letras se traducen a colores del tema (ver COLORES).
   Uso: sprite("corazon", 4)  → string <svg> con pixeles de 4px
   ========================================================== */

const COLORES = {
  X: "currentColor",
  R: "var(--rosa)",
  S: "var(--sangre)",
  Y: "var(--vela)",
  W: "var(--hueso)",
  M: "var(--morado)",
  N: "var(--niebla)",
  V: "var(--veneno)",
};

const SPRITES = {
  corazon: [
    ".XX.XX.",
    "XXXXXXX",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    "...X...",
  ],
  murcielago: [
    "M...........M",
    "MM...M.M...MM",
    "MMM..MMM..MMM",
    "MMMMMSMSMMMMM",
    "MMMMMMMMMMMMM",
    "M.MM.MMM.MM.M",
    "......M......",
  ],
  corona: [
    "Y...Y...Y",
    "YY.YYY.YY",
    "YYYYYYYYY",
    "YRYYSYYRY",
    "YYYYYYYYY",
  ],
  vela: [
    "..Y..",
    ".YSY.",
    "..Y..",
    "..N..",
    ".WWW.",
    ".WWW.",
    ".WWW.",
    ".WWW.",
    "NNNNN",
  ],
  pastel: [
    "..Y.Y.Y..",
    "..W.W.W..",
    ".RRRRRRR.",
    ".WRWWWRW.",
    "SSSSSSSSS",
    "WWWWWWWWW",
    "MMMMMMMMM",
  ],
};

function sprite(nombre, px = 4, clase = "") {
  const filas = SPRITES[nombre];
  if (!filas) return "";
  const alto = filas.length;
  const ancho = filas[0].length;
  let rects = "";
  filas.forEach((fila, y) => {
    [...fila].forEach((c, x) => {
      if (c !== ".") rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${COLORES[c]}"/>`;
    });
  });
  return `<svg class="${clase}" width="${ancho * px}" height="${alto * px}" viewBox="0 0 ${ancho} ${alto}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

# drtaylorycoco

Galería de pequeños proyectos/regalos. Sitio estático (HTML/CSS/JS), sin build.

## Estructura

```
index.html                 → portada de la galería
assets/css/base.css        → tema compartido (paleta, fuentes pixel, marcos)
assets/js/proyectos.js     → lista de proyectos que muestra la portada
assets/img/                → imágenes compartidas
proyectos/_plantilla/      → copiar para empezar un proyecto nuevo
proyectos/<slug>/          → cada proyecto en su carpeta
```

## Agregar un proyecto

1. `cp -r proyectos/_plantilla proyectos/mi-proyecto`
2. Agregar la entrada en `assets/js/proyectos.js` (con fecha `abre`: antes de esa fecha sale sellado).

## Ver en local

```
python3 -m http.server 8000
```
y abrir http://localhost:8000

## Despliegue

Cloudflare Workers (static assets) conectado a este repo. La config está en `wrangler.jsonc`; `.assetsignore` excluye lo que no debe publicarse. Cada push a `main` redespliega.

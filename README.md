# drtaylorycoco

Galería de pequeños proyectos/regalos. Sitio estático (HTML/CSS/JS), sin build.

## Estructura

```
public/                           → todo lo que se publica en el sitio
  index.html                      → portada de la galería
  assets/css/base.css             → tema compartido (paleta, fuentes pixel, marcos)
  assets/js/proyectos.js          → lista de proyectos que muestra la portada
  assets/img/                     → imágenes compartidas
  proyectos/_plantilla/           → copiar para empezar un proyecto nuevo
  proyectos/<slug>/               → cada proyecto en su carpeta
wrangler.jsonc                    → config de Cloudflare Workers
```

## Agregar un proyecto

1. `cp -r public/proyectos/_plantilla public/proyectos/mi-proyecto`
2. Agregar la entrada en `public/assets/js/proyectos.js` (con fecha `abre`: antes de esa fecha sale sellado).

## Ver en local

```
python3 -m http.server 8000 -d public
```
y abrir http://localhost:8000

## Despliegue

Cloudflare Workers (static assets) conectado a este repo. Solo se publica la carpeta `public/` (ver `wrangler.jsonc`). Cada push a `main` redespliega.

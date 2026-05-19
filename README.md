# San Martín Turismo

Sitio web institucional de promoción turística para San Martín, provincia de San Juan, Argentina. Aplicación de una sola página (landing) construida con React y Vite, orientada a despliegue estático en hosting compartido o CDN.

## Características

- Landing de una página con navegación por anclas y scroll suave
- Diseño responsive (móvil, tablet y escritorio)
- Secciones: portada, información institucional, atractivos, contacto y pie de página
- Integración con Google Maps (iframe embebido)
- Botón flotante de contacto vía WhatsApp
- Build optimizado para producción (HTML, CSS y JS minificados)

## Stack tecnológico

| Área        | Tecnología        | Versión (referencia) |
|-------------|-------------------|----------------------|
| UI          | React             | 18.x                 |
| Bundler     | Vite              | 5.x                  |
| Estilos     | CSS3 (variables)  | —                    |
| Lenguaje    | JavaScript (ESM)  | ES2020+              |

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 LTS o superior
- npm 9+ (incluido con Node)

## Instalación y desarrollo

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd turismo_sm

# Instalar dependencias
npm install

# Servidor de desarrollo (http://localhost:5173)
npm run dev
```

## Scripts disponibles

| Comando           | Descripción                                      |
|-------------------|--------------------------------------------------|
| `npm run dev`     | Servidor de desarrollo con recarga en caliente   |
| `npm run build`   | Genera la carpeta `dist/` lista para producción  |
| `npm run preview` | Sirve localmente el build de producción          |

## Despliegue

El artefacto de producción es el contenido de la carpeta `dist/`, generado con `npm run build`.

### Ruta base (`base` en Vite)

El proyecto está configurado con `base: '/turismo/'` en `vite.config.js`. Eso implica:

- En desarrollo, los assets se resuelven bajo esa ruta si el servidor lo requiere.
- En producción, el sitio debe publicarse en `https://tudominio.com/turismo/` (o ajustar `base` a `'/'` si se despliega en la raíz del dominio).

Tras cambiar `base`, ejecutar de nuevo `npm run build`.

### Hosting estático

Compatible con cualquier hosting que sirva archivos estáticos, por ejemplo:

- FTP/cPanel (contenido de `dist/` en `public_html` o subcarpeta)
- Netlify, Vercel, Cloudflare Pages, GitHub Pages

Instrucciones detalladas de despliegue por FTP y Apache: ver [INSTRUCCIONES_DEPLOY.md](./INSTRUCCIONES_DEPLOY.md).

### Documentación técnica

Para reproducir el proyecto, entender la arquitectura o adaptar el despliegue en otro entorno: [docs/SDD.md](./docs/SDD.md).

## Estructura del repositorio

```
turismo_sm/
├── public/              # Assets estáticos (favicon, logos)
├── src/
│   ├── components/      # Secciones de la landing
│   ├── styles/          # Hojas de estilo por componente
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        # Variables globales y reset
├── docs/
│   └── SDD.md           # Documento de diseño del software
├── index.html
├── vite.config.js
├── package.json
└── INSTRUCCIONES_DEPLOY.md
```

## Personalización rápida

| Contenido              | Archivo principal                          |
|------------------------|--------------------------------------------|
| WhatsApp               | `src/components/WhatsAppButton.jsx`        |
| Datos de contacto      | `src/components/Contact.jsx`               |
| Listado de atractivos    | `src/components/Attractions.jsx`           |
| Imagen de portada        | `src/styles/Hero.css`                      |
| Enlaces del pie          | `src/components/Footer.jsx`                  |
| Ruta de despliegue       | `vite.config.js` (`base`)                  |

## Assets requeridos

Colocar en `public/` antes del build:

- `logo_turismo2.webp` — logo principal y favicon (referenciado en Navbar, Hero e `index.html`)
- `logo.svg` — logo alternativo si se utiliza en otras secciones

Sin estos archivos, el build compila pero las imágenes no se mostrarán en producción.

## Créditos

Desarrollado por [Soft Tech Solutions](https://softtech-system.com/).

## Licencia

Consultar con el titular del proyecto la licencia de uso y distribución antes de reutilizar el código o los contenidos institucionales.

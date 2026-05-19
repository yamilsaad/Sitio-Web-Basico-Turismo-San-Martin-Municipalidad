# SDD — San Martín Turismo

**Tipo:** Documento de diseño de software (Software Design Document)  
**Proyecto:** turismo-san-martin (`turismo_sm`)  
**Versión del documento:** 1.0  
**Última actualización:** 2026-05-18

---

## 1. Propósito

Este documento describe la arquitectura, dependencias, configuración y procedimientos para instalar, desarrollar, compilar y desplegar el sitio en cualquier máquina o entorno compatible, sin depender del conocimiento previo del desarrollador original.

## 2. Alcance

### Incluido

- Landing page estática de una sola vista (SPA sin enrutamiento por URL).
- Presentación de información turística, contacto y mapa.
- Contacto externo vía WhatsApp (enlace `wa.me`).

### Excluido

- Backend, API REST, base de datos o autenticación.
- Panel de administración o CMS.
- Internacionalización (i18n).
- Pruebas automatizadas en el repositorio actual.

## 3. Contexto del sistema

```text
[Usuario / Navegador]
        |
        v
[Hosting estático: Apache, Nginx, CDN]
        |
        v
[index.html + assets/ (JS, CSS, imágenes)]
        |
        +--> [Google Maps iframe]  (tercero)
        +--> [WhatsApp wa.me]      (tercero)
```

No hay servidor de aplicaciones en tiempo de ejecución: tras el build, solo se sirven archivos estáticos.

## 4. Arquitectura de la aplicación

### 4.1 Patrón

- **Tipo:** Single Page Application (SPA) mínima.
- **Composición:** Componentes funcionales de React, uno por sección visible.
- **Estado:** Local en componentes (`useState`, `useEffect` en Navbar). No hay store global (Redux, Context API de dominio, etc.).
- **Navegación:** Anclas HTML (`id` en secciones) + `scrollIntoView({ behavior: 'smooth' })`. No se utiliza enrutamiento del lado del cliente en el código actual.

### 4.2 Diagrama de componentes

```text
main.jsx
  └── App.jsx
        ├── Navbar.jsx      → scroll a #hero, #about, #attractions, #contact
        ├── Hero.jsx        → #hero
        ├── About.jsx       → #about
        ├── Attractions.jsx → #attractions (datos en array interno)
        ├── Contact.jsx     → #contact (mapa iframe)
        ├── Footer.jsx
        └── WhatsAppButton.jsx
```

### 4.3 Capas

| Capa        | Ubicación              | Responsabilidad                          |
|-------------|------------------------|------------------------------------------|
| Entrada     | `src/main.jsx`         | Montaje de React en `#root`              |
| Orquestación| `src/App.jsx`          | Composición de secciones                 |
| Vista       | `src/components/*.jsx` | Markup y lógica de UI por sección      |
| Estilo      | `src/styles/*.css`     | Estilos acoplados por componente         |
| Global      | `src/index.css`        | Variables CSS, reset, tipografía base    |
| Estáticos   | `public/`              | Archivos copiados tal cual al build      |

## 5. Stack y dependencias

### 5.1 Producción (`dependencies`)

| Paquete           | Uso declarado | Uso real en el código      |
|-------------------|---------------|----------------------------|
| react             | UI            | Sí                         |
| react-dom         | Renderizado   | Sí                         |
| react-router-dom  | Enrutamiento  | No (dependencia sin uso)   |

### 5.2 Desarrollo (`devDependencies`)

| Paquete              | Uso                    |
|----------------------|------------------------|
| vite                 | Dev server y build     |
| @vitejs/plugin-react | JSX y HMR en React     |

### 5.3 Recomendación de mantenimiento

Eliminar `react-router-dom` del `package.json` si no se planea añadir rutas, para reducir tamaño del bundle y claridad del proyecto.

## 6. Configuración crítica

### 6.1 Vite (`vite.config.js`)

```javascript
export default defineConfig({
  base: '/turismo/',
  plugins: [react()],
})
```

| Valor `base`   | Cuándo usarlo                                      |
|----------------|----------------------------------------------------|
| `'/turismo/'`  | Sitio en `https://dominio.com/turismo/`            |
| `'/'`          | Sitio en la raíz del dominio                       |
| `'./'`         | Rutas relativas (útil en algunos hostings locales) |

Tras modificar `base`, es obligatorio ejecutar `npm run build` de nuevo.

### 6.2 Variables de entorno

No se usan archivos `.env` en la versión actual. Datos de contacto, URLs y textos están hardcodeados en los componentes.

### 6.3 Paleta (variables en `src/index.css`)

| Variable           | Valor     | Uso típico        |
|--------------------|-----------|-------------------|
| `--primary-color`  | `#FFA500` | Acentos principales |
| `--secondary-color`| `#FFD700` | Destacados        |
| `--accent-color`   | `#90EE90` | Acentos secundarios |
| `--dark-green`     | `#2C5F2D` | Textos / fondos   |

## 7. Datos y contenido

| Dato                    | Ubicación                         | Formato        |
|-------------------------|-----------------------------------|----------------|
| Atractivos turísticos   | `Attractions.jsx` → array local   | JS en componente |
| Email, teléfono, horario| `Contact.jsx`                   | JSX estático   |
| WhatsApp (enlace)       | `WhatsAppButton.jsx`              | URL fija       |
| Coordenadas mapa        | `Contact.jsx` (iframe Google Maps)| Query string   |
| Logo                    | `public/logo_turismo2.webp`       | Archivo binario |

Para escalar contenido sin tocar lógica, una evolución natural es extraer arrays y constantes a `src/data/siteContent.js` o JSON importado.

## 8. Reproducción del entorno de desarrollo

### 8.1 Prerrequisitos

1. Node.js >= 18
2. npm >= 9
3. Git (opcional, para clonar)

### 8.2 Pasos

```bash
git clone <REPO_URL> turismo_sm
cd turismo_sm
npm install
```

Verificar que existan en `public/`:

- `logo_turismo2.webp`
- `logo.svg` (opcional según diseño)

```bash
npm run dev
```

Abrir la URL que indique Vite (por defecto `http://localhost:5173`). Si `base` no es `'/'`, la URL de desarrollo puede incluir el prefijo configurado según la versión de Vite.

### 8.3 Build de producción

```bash
npm run build
npm run preview   # opcional: validar dist/ en local
```

Salida: carpeta `dist/` con `index.html`, `assets/` (JS y CSS con hash) y copia de `public/`.

## 9. Despliegue

### 9.1 Artefacto

Subir el **contenido** de `dist/` (no la carpeta `dist` como contenedor único, salvo que el hosting lo requiera), manteniendo la estructura:

```text
(turismo/) o (raíz)/
├── index.html
├── assets/
│   ├── index-<hash>.js
│   └── index-<hash>.css
├── logo_turismo2.webp
└── logo.svg
```

### 9.2 Apache (opcional)

Si el hosting usa Apache y en el futuro se añade enrutamiento por URL, un `.htaccess` con fallback a `index.html` puede ser necesario. Para la versión actual (solo anclas), no es obligatorio.

Ver plantilla en [INSTRUCCIONES_DEPLOY.md](../INSTRUCCIONES_DEPLOY.md).

### 9.3 CI/CD sugerido (referencia)

```yaml
# Ejemplo conceptual (GitHub Actions)
- uses: actions/setup-node@v4
  with:
    node-version: '20'
- run: npm ci
- run: npm run build
- uses: actions/upload-artifact@v4
  with:
    name: dist
    path: dist/
```

## 10. Secciones y contratos de interfaz

| Sección      | `id` DOM      | Componente     | Notas                                      |
|--------------|---------------|----------------|--------------------------------------------|
| Portada      | `hero`        | Hero           | CTA abre Google Maps en nueva pestaña    |
| Institucional| `about`       | About          | Texto estático                             |
| Atractivos   | `attractions` | Attractions    | Grid de tarjetas                           |
| Contacto     | `contact`     | Contact        | iframe Maps, datos de contacto             |
| Pie          | —             | Footer         | Enlaces y créditos                         |
| WhatsApp     | —             | WhatsAppButton | `position: fixed`, fuera del flujo       |

El Navbar debe mantener sincronizados los `sectionId` con los `id` de cada sección.

## 11. Rendimiento y compatibilidad

- Build típico: del orden de ~150–170 KB de JS/CSS sin comprimir (gzip reduce significativamente).
- Navegadores: últimas versiones de Chrome, Firefox, Safari y Edge; IE no soportado.
- Imágenes: preferir WebP para logos; fondo del Hero definido en CSS (`Hero.css`).

## 12. Deuda técnica conocida

| Ítem                         | Impacto              | Mitigación sugerida                    |
|------------------------------|----------------------|----------------------------------------|
| `react-router-dom` sin uso   | Bundle innecesario   | Remover dependencia                    |
| `useState` importado en App sin uso | Lint / ruido   | Eliminar import                        |
| Contenido en componentes     | Mantenimiento manual | Módulo `src/data/`                     |
| Emojis en UI (atractivos)    | Consistencia visual  | Iconos SVG o fuente de iconos          |
| Rutas de imagen `./logo...`  | Depende de `base`    | Usar rutas desde `public/` con `/` o import |
| `INSTRUCCIONES_DEPLOY.md` con emojis | Estilo doc     | Alinear con README si se desea         |

## 13. Seguridad

- No hay secretos en el repositorio (API keys, tokens).
- WhatsApp y Maps son enlaces/iframes públicos; no procesan datos del usuario en servidor propio.
- No incluir credenciales FTP en el repositorio; usar variables del panel de hosting o CI secrets.

## 14. Checklist de verificación post-despliegue

1. Carga de `index.html` sin errores 404 en consola.
2. Logo y favicon visibles.
3. Navegación entre secciones operativa en móvil y escritorio.
4. Mapa embebido carga correctamente.
5. Botón WhatsApp abre conversación con el número configurado.
6. Rutas de assets coherentes con el valor de `base` en Vite.

## 15. Referencias

- [README.md](../README.md) — guía rápida para desarrolladores
- [INSTRUCCIONES_DEPLOY.md](../INSTRUCCIONES_DEPLOY.md) — despliegue FTP / Apache
- [Vite — Static Deploy](https://vite.dev/guide/static-deploy.html)
- [React — Documentación](https://react.dev/)

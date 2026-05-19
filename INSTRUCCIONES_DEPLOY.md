# Despliegue a producción

Sitio: **San Martín Turismo**  
URL de producción: `https://tudominio.com/turismo/`

El proyecto usa `base: '/turismo/'` en `vite.config.js`. No cambiar ese valor salvo que el sitio se mueva a otra ruta.

---

## 1. Generar el build

En la raíz del proyecto:

```bash
npm install
npm run build
```

Se crea la carpeta `dist/` con HTML, CSS, JS e imágenes optimizados.

---

## 2. Qué subir

Subir el **contenido** de `dist/` (archivos y carpetas internas), no la carpeta `dist` como único elemento suelto.

Archivos típicos:

- `index.html`
- carpeta `assets/`
- `logo_turismo2.webp`
- `logo.svg`

---

## 3. Dónde subir (FTP / cPanel)

1. Conectar al servidor (DonWeb u otro) con FTP o administrador de archivos.
2. Ir a la raíz del sitio (`public_html`, `www` o equivalente).
3. Crear la carpeta `turismo` si no existe.
4. Subir dentro de `turismo/` todo el contenido de `dist/`.

Estructura esperada en el servidor:

```text
public_html/
└── turismo/
    ├── index.html
    ├── assets/
    │   ├── index-XXXXX.js
    │   └── index-XXXXX.css
    ├── logo_turismo2.webp
    └── logo.svg
```

El sitio debe abrirse en: `https://tudominio.com/turismo/`

No subir el build a la raíz de `public_html` salvo que se cambie antes `base` en Vite a `'/'` y se vuelva a compilar.

---

## 4. Apache: .htaccess (opcional)

Solo si el hosting usa Apache. Crear `public_html/turismo/.htaccess`:

```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

La versión actual es una landing con anclas; no requiere reglas de reescritura para rutas de React.

---

## 5. Verificación

Tras el despliegue, comprobar en `https://tudominio.com/turismo/`:

1. La página carga sin errores 404 en la consola del navegador.
2. Logo y favicon visibles.
3. Navegación: Inicio, Sobre Nosotros, Atractivos, Contacto.
4. Mapa de Google Maps visible.
5. Botón de WhatsApp abre el chat correcto.
6. Vista correcta en móvil y escritorio.

---

## 6. Actualizaciones

1. Modificar el código fuente.
2. Ejecutar `npm run build`.
3. Subir de nuevo el contenido de `dist/` a `public_html/turismo/`, sobrescribiendo archivos anteriores.

Los nombres en `assets/` pueden cambiar de hash en cada build; conviene subir la carpeta `assets/` completa.

---

## Referencia rápida

| Concepto | Valor |
|----------|--------|
| Ruta pública | `/turismo/` |
| Carpeta local de build | `dist/` |
| Carpeta en servidor | `public_html/turismo/` |
| Comando de build | `npm run build` |

**Contacto desarrollo:** [Soft Tech Solutions](https://softtech-system.com/)

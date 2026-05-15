# ESCÁNER DE FRECUENCIA FINANCIERA™ 2026
## Guía Completa de Despliegue

---

## 📁 ESTRUCTURA DEL PROYECTO

```
scanner-quiz/
├── index.html      ← Página principal (estructura)
├── style.css       ← Todo el diseño visual
├── script.js       ← Lógica, preguntas, resultados, animaciones
├── assets/         ← Carpeta para tus archivos media
│   └── (vacía por ahora — ver sección ASSETS)
└── GUIA.md         ← Este archivo
```

---

## ✏️ CÓMO EDITAR CONTENIDO

### Cambiar preguntas
Abre `script.js` → busca `const QUESTIONS = [` → edita el `text:` de cada pregunta y el `text:` de cada respuesta.

### Cambiar resultados
Abre `script.js` → busca `const RESULTS = {` → edita el `title:`, `message:` de cada tipo de resultado.

### Cambiar el CTA final (URL de destino)
Abre `script.js` → primera línea → cambia:
```js
const REDIRECT_URL = 'https://academia.mundophi.com/frecuencia-dinero-premium';
```

### Cambiar colores
Abre `style.css` → busca `:root {` → modifica las variables CSS.
- `--gold` → color dorado principal
- `--emerald` → color verde
- `--black` → fondo

### Cambiar textos del intro
Abre `index.html` → busca `screen-intro` → edita el texto dentro de los divs `.intro-line`.

---

## 🚀 SUBIR A GITHUB (paso a paso)

### 1. Crear cuenta en GitHub
Ve a https://github.com y crea una cuenta si no tienes.

### 2. Crear repositorio
- Haz clic en "New repository"
- Nombre: `scanner-frecuencia-financiera`
- Selecciona "Public"
- NO marques "Add README"
- Haz clic en "Create repository"

### 3. Subir los archivos
**Opción A — Desde el navegador (más fácil):**
1. En tu repositorio vacío, haz clic en "uploading an existing file"
2. Arrastra los 3 archivos (`index.html`, `style.css`, `script.js`)
3. Haz clic en "Commit changes"

**Opción B — Con Git (terminal):**
```bash
cd scanner-quiz
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/scanner-frecuencia-financiera.git
git push -u origin main
```

---

## ▲ DESPLEGAR EN VERCEL (paso a paso)

### 1. Crear cuenta en Vercel
Ve a https://vercel.com → "Sign Up" → elige "Continue with GitHub"

### 2. Importar el proyecto
1. En el dashboard de Vercel, haz clic en "Add New Project"
2. Busca tu repositorio `scanner-frecuencia-financiera`
3. Haz clic en "Import"
4. En la configuración:
   - Framework Preset: **Other**
   - Root Directory: **./** (dejar vacío)
   - Build Command: **(dejar vacío)**
   - Output Directory: **(dejar vacío)**
5. Haz clic en "Deploy"

### 3. Tu URL estará lista en ~30 segundos
Vercel te dará una URL como: `https://scanner-frecuencia-financiera.vercel.app`

---

## 🌐 CONECTAR DOMINIO PERSONALIZADO

1. En Vercel → tu proyecto → pestaña "Settings" → "Domains"
2. Escribe tu dominio (ej: `scanner.mundophi.com`)
3. Haz clic en "Add"
4. Vercel te mostrará los registros DNS a configurar:
   - Ve al panel de tu proveedor de dominio (GoDaddy, Namecheap, etc.)
   - Agrega el registro CNAME que Vercel indica
   - En ~5 minutos estará activo con HTTPS automático

---

## 🔄 ACTUALIZAR EL PROYECTO

Después de editar archivos:

**Desde GitHub (navegador):**
1. Ve a tu repositorio
2. Haz clic en el archivo a editar
3. Clic en el lápiz ✏️
4. Edita y haz "Commit changes"
5. Vercel redespliega automáticamente en ~20 segundos

**Desde terminal:**
```bash
git add .
git commit -m "Update questions"
git push
```

---

## 📱 OPTIMIZACIÓN MOBILE/TIKTOK/INSTAGRAM

El proyecto ya está optimizado para:
- ✅ Mobile-first (viewport correcto, touch events)
- ✅ iOS scroll prevention (no rebote)
- ✅ Carga ultra rápida (sin frameworks pesados)
- ✅ Fullscreen vertical (perfecto para tráfico de TikTok/Reels)
- ✅ Fuentes preconectadas (Google Fonts)
- ✅ Sin dependencias externas (excepto Google Fonts)

### Para TikTok/Instagram:
Comparte la URL directa en tu bio o en historias con link.
La experiencia funciona perfectamente en navegador móvil.

---

## 📦 ASSETS (imágenes, sonidos, videos)

Si quieres agregar assets en el futuro:
1. Colócalos en la carpeta `/assets/`
2. En `index.html` los referencias así:
   ```html
   <img src="assets/tu-imagen.jpg">
   <audio src="assets/sonido.mp3"></audio>
   ```
3. En `style.css`:
   ```css
   background-image: url('assets/tu-imagen.jpg');
   ```

---

## ✉️ SOPORTE
Dr. Vane García · @hipnoabundancia · MundoPhi LLC

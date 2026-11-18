# P&C Consulting Group SAS — Sitio Web Corporativo

Landing page corporativa para **P&C Consulting Group SAS** (consultoría contable, tributaria, financiera y revisoría fiscal en Colombia). Construida con **Vite 5**, **HTML5**, **CSS3** y **JavaScript vanilla** (sin frameworks ni backend).

## Requisitos

- [Node.js](https://nodejs.org/) (v18 LTS o superior recomendado)
- npm (incluido con Node.js)

## Instalación y Uso

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo local
npm run dev

# 3. Compilar para producción (genera la carpeta dist/)
npm run build

# 4. Previsualizar la compilación de producción localmente
npm run preview
```

## Estructura del Proyecto

```text
PYCCONSULTING/
├── public/
│   └── favicon.svg          # Ícono de marca
├── src/
│   ├── assets/
│   │   ├── hero-logo.mp4    # Video animado del hero
│   │   └── pyc-logo.png     # Logotipo P&C
│   ├── styles/
│   │   ├── tokens.css       # Variables CSS de color, tipografía y layout
│   │   ├── base.css         # Reset, contenedor, botones y estilos base
│   │   ├── sections.css     # Estilos por sección (navbar, hero, servicios, etc.)
│   │   └── effects.css      # Animaciones 3D, partículas, reveal y reduced-motion
│   └── main.js              # Lógica interactiva (typewriter, tilt 3D, stats, FAQ, menú)
├── index.html               # Documento HTML principal
├── package.json
└── README.md
```

## Despliegue

El comando `npm run build` genera archivos estáticos en `dist/`, listos para desplegar en cualquier hosting estático (Vercel, Netlify, GitHub Pages, Cloudflare Pages, cPanel/Apache/Nginx).

## Pendientes por Validar con el Cliente (Handoff)

Antes de publicar en producción definitiva, el equipo receptor debe confirmar con el cliente los siguientes puntos:

1. **Datos legales y de contacto:**
   - `NIT 900.000.000-0` en el footer (actualmente placeholder).
   - Teléfono `+57 321 987 6543`, correo `contacto@pycconsulting.com` y dirección `Calle 93B # 12-48, Oficina 301, Bogotá, Colombia`.
2. **Inconsistencia de copy:**
   - En la sección Hero se indica `"Aliados estratégicos desde 2010"` y `"15+ Años acompañando empresas"`, mientras que la barra de estadísticas muestra `"5+ Años de experiencia"`.
3. **Enlaces sin destino (`href="#"`):**
   - Barra superior: `Portal de Clientes`, `ES / EN` (no hay cambio de idioma implementado).
   - Footer redes sociales: `LinkedIn`, `Instagram`, `WhatsApp` (el botón flotante y los CTA sí apuntan a `https://wa.me/573219876543`).
   - Footer empresa y legal: `Nosotros`, `Equipo`, `Trabaja con nosotros`, `Términos`, `Privacidad`, `Cookies`.
4. **Casos de éxito:**
   - Confirmar si `Lumina`, `Aurelia` y `Verde Edify` son definitivos o testimonios de muestra.

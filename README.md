# 🧶 Hilitos con Amor — Landing Page

Landing page moderna y elegante para una marca de amigurumis y crochet artesanal colombiana.

## 🎨 Tech Stack

- **Next.js 14** (App Router)
- **TailwindCSS** — sistema de diseño warm/artesanal
- **Framer Motion** — animaciones fluidas y fade-ins
- **Three.js + @react-three/fiber** — yarn ball 3D en el hero
- **TypeScript** — tipado completo
- **Lucide React** — iconos

## 🚀 Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Correr en desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## 📁 Estructura del proyecto

```
crochet-brand/
├── app/
│   ├── layout.tsx          # Root layout + metadata SEO
│   └── page.tsx            # Página principal
├── components/
│   ├── ui/
│   │   ├── Navbar.tsx          # Navegación sticky + mobile menu
│   │   ├── Footer.tsx          # Footer con redes sociales
│   │   ├── YarnBall3D.tsx      # Yarn ball animado con Three.js
│   │   └── AnimatedSection.tsx # Wrapper de animación reutilizable
│   └── sections/
│       ├── HeroSection.tsx     # Hero con 3D + flores flotantes
│       ├── FeaturedProducts.tsx # Grid de productos con hover
│       ├── AboutCraft.tsx      # Historia + valores artesanales
│       ├── HandmadeProcess.tsx # Timeline del proceso
│       ├── Gallery.tsx         # Galería masonry + lightbox
│       ├── Testimonials.tsx    # Carousel de testimonios
│       └── CTASection.tsx      # CTA con gradiente y botones
├── lib/
│   ├── utils.ts            # Funciones utilitarias
│   └── types.ts            # TypeScript types
├── public/
│   └── images/             # Imágenes de productos
├── styles/
│   └── globals.css         # Estilos globales + tipografías
├── tailwind.config.ts      # Configuración Tailwind extendida
└── next.config.mjs         # Configuración Next.js
```

## 🎨 Paleta de colores

| Token | Color | Uso |
|-------|-------|-----|
| `cream` | `#FFF9ED` | Fondo principal |
| `blush` | `#FFB5C8` | Acentos suaves, flores |
| `terracotta` | `#C9583A` | Color primario, CTAs |
| `sage` | `#8FB78B` | Acentos verdes suaves |
| `beige` | `#DDD0AE` | Bordes y separadores |
| `yarn-brown` | `#8B5E3C` | Texto principal |
| `yarn-gold` | `#D4A853` | Estrellas y detalles |

## ✍️ Tipografías

- **Playfair Display** — Headings serif elegantes
- **Cormorant Garamond** — Display / display grande
- **Lato** — Body text limpio
- **Dancing Script** — Acentos cursivos

## 📱 Secciones

1. **Hero** — Animaciones flotantes + yarn ball 3D (Three.js)
2. **Featured Products** — Cards con hover zoom + lightbox
3. **About Craft** — Historia + grid de valores
4. **Handmade Process** — Timeline animado 4 pasos
5. **Gallery** — Masonry grid + lightbox modal
6. **Testimonials** — Carousel interactivo
7. **CTA** — Gradiente warm + botones WhatsApp/Instagram
8. **Footer** — Links + redes sociales

## 🖼️ Agregar más productos / imágenes

Coloca las imágenes en `/public/images/` y referéncialas en los archivos de secciones:
- `FeaturedProducts.tsx` — array `products`
- `Gallery.tsx` — array `galleryItems`

## 📦 Build para producción

```bash
npm run build
npm start
```

## 🌐 Deploy recomendado

**Vercel** (gratis para proyectos Next.js):
1. Sube el proyecto a GitHub
2. Conecta con [vercel.com](https://vercel.com)
3. Deploy automático en cada push

---

Hecho con 🧶 y ❤️ para **Hilitos con Amor**

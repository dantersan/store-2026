# 🏆 FIFA Store - Tienda Online Oficial

Una tienda online moderna y completamente funcional desarrollada con **Next.js 15**, **TypeScript** y **Tailwind CSS**.

![FIFA Store](https://img.shields.io/badge/FIFA-Store-FFD700?style=for-the-badge&logo=fifa)
![Next.js](https://img.shields.io/badge/Next.js-15.0.3-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Características

- 🛍️ **Catálogo de productos** con productos FIFA auténticos
- 🔍 **Filtros interactivos** (categorías, precios, colores, tamaños)
- 📱 **Diseño responsivo** optimizado para móvil y desktop
- 🎨 **UI moderna** con componentes reutilizables
- 🚀 **Rendimiento optimizado** con Next.js App Router
- 🌐 **Navegación fluida** entre páginas
- ⚡ **Componentes interactivos** con estado funcional

## 🛠️ Tecnologías

- **Framework:** Next.js 15.0.3
- **Lenguaje:** TypeScript 5.6.3
- **Estilos:** Tailwind CSS 3.4.0
- **Componentes UI:** Componentes customizados + shadcn/ui
- **Iconos:** Lucide React
- **Imágenes:** Next.js Image + Unsplash

## 🚀 Instalación Rápida

### 1. **Clonar o descargar el proyecto**
```bash
# Si tienes git
git clone <url-del-repositorio>
cd fifa-store

# O simplemente descargar y extraer el ZIP
```

### 2. **Instalar dependencias**
```bash
npm install
# o
yarn install
```

### 3. **Ejecutar en desarrollo**
```bash
npm run dev
# o
yarn dev
```

### 4. **Abrir en el navegador**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
fifa-store/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Layout global
│   │   ├── page.tsx            # Página principal (Shop)
│   │   ├── about/              # Página About
│   │   └── globals.css         # Estilos globales
│   ├── components/             # Componentes React
│   │   ├── ui/                 # Componentes base (Button, Card, etc.)
│   │   ├── layout/             # Header, Navigation, Footer
│   │   ├── shop/               # Sidebar, ProductCard
│   │   └── about/              # Componente About
│   └── lib/                    # Utilidades y datos
│       ├── utils.ts            # Funciones helper
│       └── products.ts         # Datos de productos
├── public/                     # Archivos estáticos
├── package.json               # Dependencias y scripts
├── tailwind.config.ts         # Configuración Tailwind
├── tsconfig.json             # Configuración TypeScript
└── next.config.js            # Configuración Next.js
```

## 🎯 Funcionalidades

### 🏪 **Página Shop**
- ✅ Catálogo de 6 productos FIFA
- ✅ Sidebar con filtros funcionales:
  - 📝 Keywords (Replica, Camiseta, Trofeo)
  - 🏷️ Categorías (Copa Mundial, Adidas, Nike)
  - 💰 Rango de precios (slider interactivo)
  - 🎨 Colores (Negro, Blanco, Dorado)
  - 📏 Tamaños (M, L, XL)
- ✅ Grid responsivo de productos
- ✅ Cards con imágenes, títulos y precios

### ℹ️ **Página About**
- ✅ Sección "Acerca de nosotros"
- ✅ Imágenes de edificios FIFA
- ✅ Sección "Organización" con perfiles
- ✅ Sección "Representantes" por confederación

### 🧭 **Navegación**
- ✅ Header negro con logo FIFA STORE
- ✅ Navegación activa (Shop/About)
- ✅ Footer completo con enlaces
- ✅ Indicadores visuales de página activa

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Ejecutar en modo desarrollo

# Producción
npm run build        # Construir para producción
npm run start        # Ejecutar versión de producción

# Calidad de código
npm run lint         # Ejecutar ESLint
```

## 🎨 Componentes UI

El proyecto incluye componentes UI personalizados y optimizados:

- ✅ **Button** - Botones con variantes (default, ghost, outline)
- ✅ **Card** - Tarjetas para productos
- ✅ **Badge** - Etiquetas para keywords
- ✅ **Checkbox** - Checkboxes funcionales con estado
- ✅ **Slider** - Slider de rango dual para precios
- ✅ **Navigation** - Navegación con indicadores activos

## 🔧 Configuración

### **Tailwind CSS**
- Configurado con variables CSS custom
- Tema de colores personalizado
- Responsividad completa

### **TypeScript**
- Configuración estricta
- Paths absolutos configurados (`@/` apunta a `src/`)
- Tipos completos para todos los componentes

### **Next.js**
- App Router habilitado
- Optimización de imágenes
- Server Components por defecto
- Client Components donde es necesario

## 🚀 Despliegue

### **Vercel (Recomendado)**
```bash
npm install -g vercel
vercel
```

### **Netlify**
```bash
npm run build
# Subir carpeta .next a Netlify
```

### **Docker**
```bash
# Crear Dockerfile si es necesario
docker build -t fifa-store .
docker run -p 3000:3000 fifa-store
```

## 🔍 Solución de Problemas

### **Error: "vite no se reconoce"**
- ✅ **Solución:** Este proyecto usa Next.js, no Vite
- ✅ **Comando correcto:** `npm run dev` (no `vite`)

### **Error: Dependencias faltantes**
```bash
npm install
# o forzar reinstalación
rm -rf node_modules package-lock.json
npm install
```

### **Error: Puerto 3000 ocupado**
```bash
# Usar puerto diferente
npm run dev -- -p 3001
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea tu rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es solo para fines educativos y de demostración.

## 🎯 Próximos Pasos

- [ ] Sistema de carrito de compras
- [ ] Integración con pasarela de pagos
- [ ] Autenticación de usuarios
- [ ] Base de datos para productos
- [ ] Panel de administración
- [ ] Sistema de reseñas
- [ ] Búsqueda avanzada
- [ ] Wishlist de productos

---

**¡Desarrollado con ❤️ para demostrar las capacidades de Next.js + TypeScript!**

🚀 **¡Listo para usar en producción!**
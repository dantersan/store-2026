# 📋 FIFA Store - Guía Completa de Descarga y Ejecución

## 🎯 Resumen del Proyecto

**FIFA Store** es una tienda online moderna desarrollada con **Next.js 15**, completamente funcional con:
- ✅ Navegación entre páginas Shop/About
- ✅ Filtros interactivos en sidebar 
- ✅ Catálogo de 6 productos FIFA
- ✅ Diseño responsivo completo
- ✅ Componentes UI customizados
- ✅ Optimizado para producción

---

## 🚀 Instalación en 3 Pasos

### **PASO 1: Descargar**
```bash
# Descargar y extraer el proyecto ZIP
# O clonar con git:
git clone <url>
cd fifa-store
```

### **PASO 2: Instalar**
```bash
npm install
```

### **PASO 3: Ejecutar**
```bash
npm run dev
```

**¡Ya está! 🎉** 
Abre `http://localhost:3000` en tu navegador.

---

## ❌ Solución al Error "vite no reconocido"

**El error que estabas viendo:**
```
"vite" no se reconoce como un comando interno o externo
```

**🔧 Causa:** El proyecto está configurado para **Next.js**, no Vite.

**✅ Solución:** Usar el comando correcto:
```bash
# ❌ Incorrecto (era para desarrollo en Figma Make)
npm run dev  # cuando usaba vite

# ✅ Correcto (para el proyecto descargado)
npm run dev  # ahora usa next dev
```

---

## 📁 Estructura del Proyecto Descargado

```
fifa-store/
├── 📦 package.json              # ← Configurado para Next.js
├── ⚙️ next.config.js            # ← Configuración Next.js
├── 🎨 tailwind.config.ts        # ← Estilos Tailwind
├── 📖 README.md                 # ← Documentación completa
├── 🔧 INSTALACION.md            # ← Guía de instalación
├── 
├── src/                         # ← Código fuente
│   ├── app/                     # ← Next.js App Router
│   │   ├── layout.tsx           # ← Layout global
│   │   ├── page.tsx             # ← Página Shop
│   │   ├── about/page.tsx       # ← Página About
│   │   └── globals.css          # ← Estilos globales
│   │
│   ├── components/              # ← Componentes React
│   │   ├── ui/                  # ← Button, Card, Checkbox, etc.
│   │   ├── layout/              # ← Header, Navigation, Footer
│   │   ├── shop/                # ← Sidebar, ProductCard
│   │   └── about/               # ← Componente About
│   │
│   └── lib/                     # ← Datos y utilidades
│       ├── products.ts          # ← 6 productos FIFA
│       └── utils.ts             # ← Funciones helper
│
└── public/                      # ← Archivos estáticos
```

---

## 🔍 Verificación de Funcionamiento

### **Checklist después de `npm run dev`:**

1. **✅ Terminal muestra:**
   ```
   ▲ Next.js 15.0.3
   - Local:        http://localhost:3000
   - ready in X.Xs
   ```

2. **✅ En el navegador (`localhost:3000`):**
   - Página carga correctamente
   - Header negro con logo "FIFA STORE"
   - Navegación Shop/About funcional
   - Sidebar con filtros interactivos
   - Grid de 6 productos FIFA
   - Footer negro completo

3. **✅ Funcionalidades interactivas:**
   - Hacer clic en "About" → cambia de página
   - Checkboxes en sidebar → se activan/desactivan
   - Slider de precios → se mueve
   - Responsive → funciona en móvil

---

## 💻 Comandos Principales

| Comando | Propósito | Cuándo usar |
|---------|-----------|-------------|
| `npm install` | Instalar dependencias | Una sola vez al descargar |
| `npm run dev` | Desarrollo | Cada vez que desarrolles |
| `npm run build` | Construir para producción | Antes de desplegar |
| `npm run start` | Ejecutar versión de producción | En servidor |
| `npm run lint` | Revisar código | Antes de commits |

---

## 🛠️ Tecnologías Incluidas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Next.js** | 15.0.3 | Framework React |
| **TypeScript** | 5.6.3 | Tipado estático |
| **Tailwind CSS** | 3.4.0 | Framework CSS |
| **Lucide React** | 0.446.0 | Iconos |
| **React** | 18.3.1 | Librería UI |

---

## 🎨 Personalización Rápida

### **Cambiar productos:**
```typescript
// src/lib/products.ts
export const products = [
  {
    id: "1",
    title: "Tu producto aquí",
    price: "99.99 US$",
    image: "https://tu-imagen.jpg"
  },
  // ... más productos
];
```

### **Cambiar colores:**
```typescript
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      primary: "tu-color-aqui"
    }
  }
}
```

### **Cambiar logo:**
```typescript
// src/components/layout/Header.tsx
<div className="flex items-center space-x-2">
  <div className="bg-white text-black px-3 py-1 font-bold">TU LOGO</div>
  <span className="font-bold">TU STORE</span>
</div>
```

---

## 🚀 Despliegue en Producción

### **Opción 1: Vercel (Recomendado)**
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### **Opción 2: Netlify**
```bash
# Construir
npm run build

# Subir carpeta .next a Netlify
```

### **Opción 3: Servidor propio**
```bash
# Construir
npm run build

# Ejecutar en producción
npm run start
```

---

## 🆘 Troubleshooting Completo

### **Error: "comando no encontrado"**
```bash
# Instalar Node.js desde nodejs.org
# Reiniciar terminal
node --version  # Verificar
```

### **Error: "puerto en uso"**
```bash
# Usar otro puerto
npm run dev -- -p 3001
```

### **Error: "dependencias faltantes"**
```bash
# Reinstalar
rm -rf node_modules package-lock.json
npm install
```

### **Error: "no se encuentran imágenes"**
```bash
# Las imágenes vienen de Unsplash, verificar conexión a internet
```

---

## 📝 Archivos de Configuración Importantes

### **package.json** ✅
```json
{
  "name": "fifa-store",
  "scripts": {
    "dev": "next dev",      # ← Comando correcto
    "build": "next build",
    "start": "next start"
  }
}
```

### **next.config.js** ✅
```javascript
module.exports = {
  images: {
    domains: ['images.unsplash.com'],  # ← Para imágenes externas
  }
}
```

### **tsconfig.json** ✅
```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]   # ← Imports absolutos
    }
  }
}
```

---

## 🎯 Qué Puedes Hacer Ahora

### **Inmediato:**
- ✅ Explorar la aplicación funcionando
- ✅ Probar todas las funcionalidades
- ✅ Ver el código en `src/`

### **Personalización:**
- 🎨 Cambiar colores y estilos
- 📦 Agregar más productos
- 🔧 Modificar componentes
- 📱 Ajustar responsive

### **Extensión:**
- 🛒 Agregar carrito de compras
- 🔐 Sistema de autenticación
- 💳 Integrar pagos
- 📊 Dashboard de administración

---

## 🔗 Recursos Útiles

- 📖 **Next.js Docs:** https://nextjs.org/docs
- 🎨 **Tailwind CSS:** https://tailwindcss.com/docs
- 🔧 **TypeScript:** https://www.typescriptlang.org/docs
- ⚡ **Vercel Deploy:** https://vercel.com/docs

---

## 📞 Soporte

**Si tienes problemas:**

1. 📋 **Revisar** esta guía completa
2. 🔍 **Verificar** que Node.js 18+ esté instalado
3. 💻 **Ejecutar** `npm install` antes de `npm run dev`
4. 🌐 **Comprobar** conexión a internet para imágenes
5. 📧 **Contactar** con detalles específicos del error

---

**🎉 ¡Disfruta construyendo tu FIFA Store!**

*Proyecto listo para desarrollo, personalización y despliegue en producción.* 🚀
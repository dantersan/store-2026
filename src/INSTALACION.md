# 🚀 Guía de Instalación FIFA Store

## ⚡ Instalación Rápida (5 minutos)

### 1. **Verificar Requisitos**
```bash
# Verificar Node.js (versión 18 o superior)
node --version
# Debe mostrar algo como: v18.17.0 o superior

# Verificar npm
npm --version
# Debe mostrar algo como: 9.6.7 o superior
```

> **💡 Si no tienes Node.js:** Descárgalo desde [nodejs.org](https://nodejs.org/)

### 2. **Descargar el Proyecto**

**Opción A: Con Git**
```bash
git clone <url-del-repositorio>
cd fifa-store
```

**Opción B: Sin Git (descargar ZIP)**
1. Descargar el archivo ZIP del proyecto
2. Extraer en tu carpeta deseada
3. Abrir terminal en esa carpeta

### 3. **Instalar Dependencias**
```bash
npm install
```

> **⏱️ Tiempo estimado:** 2-3 minutos

### 4. **Ejecutar el Proyecto**
```bash
npm run dev
```

### 5. **Abrir en el Navegador**
```
http://localhost:3000
```

**¡Listo! 🎉 Tu FIFA Store está funcionando.**

---

## 🔧 Instalación Detallada

### **Pre-requisitos**

| Herramienta | Versión Mínima | Verificar |
|-------------|---------------|-----------|
| Node.js     | 18.0.0        | `node --version` |
| npm         | 9.0.0         | `npm --version` |

### **Estructura después de la instalación**
```
fifa-store/
├── node_modules/          # ✅ Dependencias instaladas
├── src/                   # ✅ Código fuente
├── public/                # ✅ Archivos estáticos
├── package.json           # ✅ Configuración del proyecto
└── README.md             # ✅ Documentación
```

### **Dependencias Principales**
```json
{
  "next": "15.0.3",                    // Framework React
  "react": "^18.3.1",                 // Librería UI
  "react-dom": "^18.3.1",             // DOM React
  "typescript": "^5.6.3",             // Tipado estático
  "tailwindcss": "^3.4.0",            // Framework CSS
  "lucide-react": "^0.446.0",         // Iconos
  "clsx": "^2.1.1",                   // Utilidad de clases
  "tailwind-merge": "^2.5.2",         // Merge de clases Tailwind
  "class-variance-authority": "^0.7.0" // Variantes de componentes
}
```

---

## 🚨 Solución de Problemas

### **Error: "comando no encontrado"**

**Problema:** `npm: command not found` o `node: command not found`

**Solución:**
1. Instalar Node.js desde [nodejs.org](https://nodejs.org/)
2. Reiniciar la terminal
3. Verificar: `node --version`

### **Error: "puerto 3000 en uso"**

**Problema:** `Error: listen EADDRINUSE :::3000`

**Solución:**
```bash
# Opción 1: Usar otro puerto
npm run dev -- -p 3001

# Opción 2: Matar proceso en puerto 3000
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### **Error: "dependencias faltantes"**

**Problema:** `Module not found` o errores de importación

**Solución:**
```bash
# Limpiar e instalar de nuevo
rm -rf node_modules
rm package-lock.json
npm install
```

### **Error: "permisos insuficientes"**

**Problema:** `EACCES` error al instalar

**Solución:**
```bash
# Mac/Linux
sudo npm install

# O configurar npm para usar directorio local
npm config set prefix ~/.npm-global
export PATH=~/.npm-global/bin:$PATH
```

### **Error: "versión de Node.js incompatible"**

**Problema:** `engines` error o problemas de compatibilidad

**Solución:**
```bash
# Actualizar Node.js a versión LTS
# O usar nvm para manejar versiones
nvm install 18
nvm use 18
```

---

## ⚙️ Scripts Disponibles

| Comando | Descripción | Cuándo usar |
|---------|-------------|-------------|
| `npm run dev` | Modo desarrollo | 🔄 Durante desarrollo |
| `npm run build` | Construir para producción | 🏗️ Antes de desplegar |
| `npm run start` | Ejecutar versión construida | 🚀 En producción |
| `npm run lint` | Revisar código | 🧹 Antes de commit |

---

## 🌍 Variables de Entorno (Opcional)

Si necesitas configurar variables de entorno:

1. **Crear archivo `.env.local`:**
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

2. **Usar en el código:**
```typescript
const apiUrl = process.env.NEXT_PUBLIC_API_URL
```

---

## 🔄 Comandos de Desarrollo

### **Desarrollo diario**
```bash
# Iniciar desarrollo
npm run dev

# En otra terminal (opcional):
npm run lint    # Revisar código
```

### **Preparar para producción**
```bash
npm run build   # Construir
npm run start   # Probar localmente
```

### **Limpiar proyecto**
```bash
# Limpiar dependencias
rm -rf node_modules package-lock.json
npm install

# Limpiar build
rm -rf .next
npm run build
```

---

## 📱 Verificar Instalación

### **Checklist de funcionamiento:**

- [ ] ✅ `npm run dev` ejecuta sin errores
- [ ] ✅ `http://localhost:3000` carga la página
- [ ] ✅ Navegación Shop/About funciona
- [ ] ✅ Sidebar con filtros es interactivo
- [ ] ✅ Productos se muestran correctamente
- [ ] ✅ Imágenes cargan sin problemas
- [ ] ✅ Responsive design funciona en móvil

### **Test rápido:**
1. Abrir `http://localhost:3000`
2. Hacer clic en "About" → debe cambiar de página
3. Volver a "Shop" → debe mostrar productos
4. Hacer clic en checkboxes del sidebar → deben activarse
5. Redimensionar ventana → debe ser responsive

---

## 🎯 Próximos Pasos

Después de la instalación exitosa:

1. **📖 Leer:** `README.md` para entender la estructura
2. **🔧 Explorar:** Archivos en `src/` para entender el código
3. **🎨 Personalizar:** Colores y estilos en `tailwind.config.ts`
4. **📝 Modificar:** Productos en `src/lib/products.ts`
5. **🚀 Desplegar:** En Vercel, Netlify o tu plataforma preferida

---

## 🆘 Soporte

Si tienes problemas:

1. **📋 Revisa** esta guía de instalación
2. **🔍 Busca** el error específico en Google
3. **📧 Contacta** al desarrollador con detalles del error

**Template de reporte de error:**
```
🚨 Error: [título del error]
🖥️ Sistema: [Windows/Mac/Linux]
📦 Node.js: [versión]
⚡ npm: [versión]
📄 Comando ejecutado: [comando que falló]
❌ Error completo: [mensaje de error]
```

---

**¡Feliz desarrollo! 🚀**
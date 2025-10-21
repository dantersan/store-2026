#!/bin/bash

echo "🚀 FIFA Store - Instalación Automática"
echo "======================================"

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "💡 Por favor, instala Node.js desde https://nodejs.org/"
    exit 1
fi

# Verificar versión de Node.js
NODE_VERSION=$(node -v | cut -d 'v' -f 2 | cut -d '.' -f 1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Node.js versión $NODE_VERSION detectada"
    echo "💡 Se requiere Node.js 18 o superior"
    echo "📥 Descarga la versión LTS desde https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) - Compatible"
echo "✅ npm $(npm -v) - Compatible"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
echo "⏱️  Esto puede tomar 2-3 minutos..."
echo ""

if npm install; then
    echo ""
    echo "🎉 ¡Instalación completada exitosamente!"
    echo ""
    echo "🚀 Para ejecutar el proyecto:"
    echo "   npm run dev"
    echo ""
    echo "🌐 Luego abre:"
    echo "   http://localhost:3000"
    echo ""
    echo "📖 Para más información:"
    echo "   Leer README.md"
else
    echo ""
    echo "❌ Error durante la instalación"
    echo "💡 Posibles soluciones:"
    echo "   1. Verificar conexión a internet"
    echo "   2. Limpiar caché: npm cache clean --force"
    echo "   3. Eliminar node_modules y reinstalar"
    echo ""
    exit 1
fi
# Guía de Implementación de FIFA Store en Next.js

## Pasos Detallados para Migrar a Next.js

### 1. Configuración Inicial del Proyecto

```bash
# Crear nuevo proyecto Next.js con TypeScript
npx create-next-app@latest fifa-store --typescript --tailwind --app

# Navegar al directorio del proyecto
cd fifa-store

# Instalar dependencias adicionales
npm install lucide-react
npm install @radix-ui/react-checkbox
npm install @radix-ui/react-slider
npm install @radix-ui/react-dialog
npm install class-variance-authority
npm install clsx
npm install tailwind-merge
```

### 2. Estructura de Directorios

```
fifa-store/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── shop/
│   │   └── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Navigation.tsx
│   ├── ProductCard.tsx
│   ├── Sidebar.tsx
│   ├── About.tsx
│   └── ui/
│       ├── button.tsx
│       ├── input.tsx
│       ├── checkbox.tsx
│       ├── slider.tsx
│       ├── badge.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts
├── public/
│   └── images/
│       ├── trophy1.png
│       ├── product2.png
│       ├── product3.png
│       ├── product4.png
│       ├── product5.png
│       └── product6.png
└── types/
    └── product.ts
```

### 3. Configuración de Tailwind CSS

**tailwind.config.js**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#030213',
        secondary: '#f3f3f5',
        accent: '#e9ebef',
        destructive: '#d4183d',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
}
```

### 4. Tipos TypeScript

**types/product.ts**
```typescript
export interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  description?: string;
  category: 'trophy' | 'jersey' | 'accessory';
  brand?: string;
  sizes?: string[];
  colors?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}
```

### 5. Layout Principal

**app/layout.tsx**
```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'FIFA Store - Tienda Oficial',
  description: 'La tienda oficial de FIFA con productos auténticos y memorabilia',
  keywords: ['FIFA', 'fútbol', 'camisetas', 'trofeos', 'Mundial'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
```

### 6. Página Principal

**app/page.tsx**
```typescript
import { Header } from '@/components/Header'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { ShopPage } from '@/components/ShopPage'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      <ShopPage />
      <Footer />
    </div>
  )
}
```

### 7. Página de Tienda

**app/shop/page.tsx**
```typescript
import { Header } from '@/components/Header'
import { Navigation } from '@/components/Navigation'
import { Sidebar } from '@/components/Sidebar'
import { ProductGrid } from '@/components/ProductGrid'
import { Footer } from '@/components/Footer'

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">Shop</p>
          </div>
          <ProductGrid />
        </main>
      </div>
      
      <Footer />
    </div>
  )
}
```

### 8. Página Acerca de

**app/about/page.tsx**
```typescript
import { Header } from '@/components/Header'
import { Navigation } from '@/components/Navigation'
import { About } from '@/components/About'
import { Footer } from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      <About />
      <Footer />
    </div>
  )
}
```

### 9. Gestión de Estado (Opcional con Zustand)

```bash
npm install zustand
```

**lib/store.ts**
```typescript
import { create } from 'zustand'
import { Product, CartItem } from '@/types/product'

interface StoreState {
  cart: CartItem[]
  isCartOpen: boolean
  searchQuery: string
  filters: {
    category: string[]
    priceRange: [number, number]
    colors: string[]
    sizes: string[]
  }
  
  // Actions
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  toggleCart: () => void
  setSearchQuery: (query: string) => void
  updateFilters: (filters: Partial<StoreState['filters']>) => void
  clearCart: () => void
}

export const useStore = create<StoreState>((set) => ({
  cart: [],
  isCartOpen: false,
  searchQuery: '',
  filters: {
    category: [],
    priceRange: [0, 500],
    colors: [],
    sizes: [],
  },
  
  addToCart: (product, quantity = 1) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id)
      
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        }
      }
      
      return {
        cart: [...state.cart, { ...product, quantity }],
      }
    }),
    
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),
    
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      ),
    })),
    
  toggleCart: () =>
    set((state) => ({ isCartOpen: !state.isCartOpen })),
    
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  updateFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
    
  clearCart: () => set({ cart: [] }),
}))
```

### 10. Optimizaciones de Next.js

**next.config.js**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig
```

### 11. Componente de Imagen Optimizada

**components/OptimizedImage.tsx**
```typescript
import Image from 'next/image'
import { useState } from 'react'

interface OptimizedImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
}

export function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  width = 400, 
  height = 400 
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`object-contain transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoadingComplete={() => setIsLoading(false)}
        priority
      />
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
    </div>
  )
}
```

### 12. SEO y Metadatos

**app/shop/layout.tsx**
```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tienda FIFA - Productos Oficiales',
  description: 'Explora nuestra colección de productos oficiales FIFA incluyendo trofeos, camisetas y memorabilia.',
  keywords: ['FIFA Store', 'trofeos FIFA', 'camisetas fútbol', 'productos oficiales'],
  openGraph: {
    title: 'Tienda FIFA - Productos Oficiales',
    description: 'Productos oficiales y auténticos de FIFA',
    images: ['/images/fifa-store-og.jpg'],
  },
}

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
```

### 13. Comandos de Desarrollo

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Iniciar servidor de producción
npm start

# Linting
npm run lint

# Análisis de bundle
npm run analyze
```

### 14. Variables de Entorno

**.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
DATABASE_URL=postgresql://...
```

### 15. Consideraciones de Rendimiento

- **Lazy Loading**: Usar dynamic imports para componentes pesados
- **Code Splitting**: Separar código por rutas
- **Image Optimization**: Usar Next.js Image component
- **Caching**: Implementar cache strategies
- **Bundle Analysis**: Analizar y optimizar el tamaño del bundle

### 16. Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy a producción
vercel --prod
```

Esta guía proporciona una base sólida para implementar la FIFA Store en Next.js con TypeScript, manteniendo las mejores prácticas de rendimiento, SEO y experiencia de usuario.
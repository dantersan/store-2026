# Guía Completa: FIFA Store en Next.js con TypeScript

## 📋 Pasos Detallados para Implementación

### 1. 🚀 Configuración Inicial del Proyecto

```bash
# Crear nuevo proyecto Next.js con configuración completa
npx create-next-app@latest fifa-store \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

# Navegar al directorio
cd fifa-store

# Instalar dependencias para el sistema de componentes
npm install lucide-react
npm install @radix-ui/react-accordion
npm install @radix-ui/react-checkbox
npm install @radix-ui/react-dialog
npm install @radix-ui/react-dropdown-menu
npm install @radix-ui/react-slider
npm install @radix-ui/react-tabs
npm install class-variance-authority
npm install clsx
npm install tailwind-merge

# Dependencias adicionales para funcionalidad avanzada
npm install zustand # Para manejo de estado global
npm install react-hook-form @hookform/resolvers zod # Para formularios
npm install sonner # Para notificaciones toast
```

### 2. 📁 Estructura Completa de Directorios

```
fifa-store/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── about/
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── shop/
│   │   │   ├── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── [productId]/
│   │   │       └── page.tsx
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── products/
│   │       │   └── route.ts
│   │       └── cart/
│   │           └── route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── shop/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGrid.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── ProductFilters.tsx
│   │   ├── cart/
│   │   │   ├── CartDrawer.tsx
│   │   │   ├── CartItem.tsx
│   │   │   └── CartSummary.tsx
│   │   ├── about/
│   │   │   ├── AboutHero.tsx
│   │   │   ├── OrganizationSection.tsx
│   │   │   └── RepresentativesGrid.tsx
│   │   └── ui/ # Componentes shadcn/ui
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── store.ts
│   │   ├── api.ts
│   │   └── validations.ts
│   ├── types/
│   │   ├── product.ts
│   │   ├── cart.ts
│   │   └── api.ts
│   ├── hooks/
│   │   ├── useCart.ts
│   │   ├── useProducts.ts
│   │   └── useLocalStorage.ts
│   └── data/
│       ├── products.ts
│       └── fifa-officials.ts
├── public/
│   ├── images/
│   │   ├── products/
│   │   ├── fifa-logo.svg
│   │   └── favicon.ico
└── next.config.js
```

### 3. ⚙️ Configuración de Next.js

**next.config.js**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
        port: '',
        pathname: '/**',
      },
    ],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    appDir: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
}

module.exports = nextConfig
```

### 4. 🎨 Configuración de Tailwind CSS

**tailwind.config.ts**
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#030213',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#f3f3f5',
          foreground: '#030213',
        },
        fifa: {
          yellow: '#FFD100',
          blue: '#0066CC',
          green: '#00B140',
          red: '#FF0000',
        },
        border: 'rgba(0, 0, 0, 0.1)',
        ring: '#b3b3b3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

### 5. 📝 Definición de Tipos TypeScript

**src/types/product.ts**
```typescript
export interface Product {
  id: string
  title: string
  description?: string
  price: number
  currency: string
  image: string
  images?: string[]
  category: ProductCategory
  brand?: string
  sizes?: Size[]
  colors?: Color[]
  tags?: string[]
  inStock: boolean
  featured?: boolean
  createdAt: Date
  updatedAt: Date
}

export type ProductCategory = 
  | 'trophy' 
  | 'jersey' 
  | 'accessory' 
  | 'collectible'

export interface Size {
  id: string
  name: string
  value: string
}

export interface Color {
  id: string
  name: string
  hex: string
}

export interface ProductFilters {
  category: ProductCategory[]
  priceRange: [number, number]
  colors: string[]
  sizes: string[]
  brands: string[]
  inStock?: boolean
}
```

**src/types/cart.ts**
```typescript
import { Product } from './product'

export interface CartItem {
  id: string
  product: Product
  quantity: number
  selectedSize?: string
  selectedColor?: string
  addedAt: Date
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
  updatedAt: Date
}

export interface CartSummary {
  subtotal: number
  tax: number
  shipping: number
  total: number
  savings?: number
}
```

### 6. 🗄️ Manejo de Estado Global con Zustand

**src/lib/store.ts**
```typescript
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Product, ProductFilters } from '@/types/product'
import { Cart, CartItem } from '@/types/cart'

interface StoreState {
  // Cart state
  cart: Cart
  isCartOpen: boolean
  
  // Product filters
  filters: ProductFilters
  searchQuery: string
  
  // UI state
  currentPage: 'shop' | 'about'
  
  // Actions
  addToCart: (product: Product, quantity?: number, options?: {
    selectedSize?: string
    selectedColor?: string
  }) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  
  setFilters: (filters: Partial<ProductFilters>) => void
  setSearchQuery: (query: string) => void
  setCurrentPage: (page: 'shop' | 'about') => void
  
  // Computed values
  getCartTotal: () => number
  getCartItemCount: () => number
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      cart: {
        items: [],
        total: 0,
        itemCount: 0,
        updatedAt: new Date(),
      },
      isCartOpen: false,
      filters: {
        category: [],
        priceRange: [0, 500],
        colors: [],
        sizes: [],
        brands: [],
      },
      searchQuery: '',
      currentPage: 'shop',
      
      // Actions
      addToCart: (product, quantity = 1, options = {}) => {
        set((state) => {
          const existingItemIndex = state.cart.items.findIndex(
            (item) => item.product.id === product.id &&
            item.selectedSize === options.selectedSize &&
            item.selectedColor === options.selectedColor
          )
          
          let newItems: CartItem[]
          
          if (existingItemIndex >= 0) {
            newItems = [...state.cart.items]
            newItems[existingItemIndex].quantity += quantity
          } else {
            const newItem: CartItem = {
              id: `${product.id}-${Date.now()}`,
              product,
              quantity,
              selectedSize: options.selectedSize,
              selectedColor: options.selectedColor,
              addedAt: new Date(),
            }
            newItems = [...state.cart.items, newItem]
          }
          
          return {
            cart: {
              ...state.cart,
              items: newItems,
              updatedAt: new Date(),
            },
          }
        })
      },
      
      removeFromCart: (itemId) => {
        set((state) => ({
          cart: {
            ...state.cart,
            items: state.cart.items.filter((item) => item.id !== itemId),
            updatedAt: new Date(),
          },
        }))
      },
      
      updateQuantity: (itemId, quantity) => {
        set((state) => ({
          cart: {
            ...state.cart,
            items: state.cart.items.map((item) =>
              item.id === itemId ? { ...item, quantity } : item
            ),
            updatedAt: new Date(),
          },
        }))
      },
      
      clearCart: () => {
        set((state) => ({
          cart: {
            items: [],
            total: 0,
            itemCount: 0,
            updatedAt: new Date(),
          },
        }))
      },
      
      toggleCart: () => {
        set((state) => ({ isCartOpen: !state.isCartOpen }))
      },
      
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }))
      },
      
      setSearchQuery: (searchQuery) => {
        set({ searchQuery })
      },
      
      setCurrentPage: (currentPage) => {
        set({ currentPage })
      },
      
      // Computed values
      getCartTotal: () => {
        const { cart } = get()
        return cart.items.reduce(
          (total, item) => total + (item.product.price * item.quantity),
          0
        )
      },
      
      getCartItemCount: () => {
        const { cart } = get()
        return cart.items.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: 'fifa-store-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        filters: state.filters,
      }),
    }
  )
)
```

### 7. 🏗️ Layout Principal de la Aplicación

**src/app/layout.tsx**
```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/sonner'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    template: '%s | FIFA Store',
    default: 'FIFA Store - Tienda Oficial',
  },
  description: 'La tienda oficial de FIFA con productos auténticos, camisetas, trofeos y memorabilia del fútbol mundial.',
  keywords: [
    'FIFA',
    'fútbol',
    'soccer',
    'camisetas oficiales',
    'trofeos',
    'memorabilia',
    'Copa Mundial',
    'tienda oficial'
  ],
  authors: [{ name: 'FIFA' }],
  creator: 'FIFA',
  publisher: 'FIFA',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://store.fifa.com',
    siteName: 'FIFA Store',
    title: 'FIFA Store - Tienda Oficial',
    description: 'Productos oficiales de FIFA - Camisetas, trofeos y memorabilia',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FIFA Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FIFA Store - Tienda Oficial',
    description: 'Productos oficiales de FIFA',
    images: ['/twitter-image.jpg'],
    creator: '@FIFA',
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <Toaster position="bottom-right" />
      </body>
    </html>
  )
}
```

### 8. 🏠 Página Principal

**src/app/page.tsx**
```typescript
import { Navigation } from '@/components/layout/Navigation'
import { ShopPage } from '@/components/shop/ShopPage'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Inicio',
  description: 'Bienvenido a FIFA Store - La tienda oficial con los mejores productos de fútbol',
}

export default function HomePage() {
  return (
    <>
      <Navigation />
      <ShopPage />
    </>
  )
}
```

### 9. 🛍️ Página de Tienda

**src/app/shop/page.tsx**
```typescript
import { Navigation } from '@/components/layout/Navigation'
import { Sidebar } from '@/components/shop/Sidebar'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tienda',
  description: 'Explora nuestra colección completa de productos oficiales FIFA',
}

export default function ShopPage() {
  return (
    <>
      <Navigation />
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">Shop</p>
          </div>
          <ProductGrid />
        </main>
      </div>
    </>
  )
}
```

### 10. ℹ️ Página Acerca de

**src/app/about/page.tsx**
```typescript
import { Navigation } from '@/components/layout/Navigation'
import { AboutHero } from '@/components/about/AboutHero'
import { OrganizationSection } from '@/components/about/OrganizationSection'
import { RepresentativesGrid } from '@/components/about/RepresentativesGrid'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Acerca de',
  description: 'Conoce más sobre FIFA y nuestra organización mundial del fútbol',
}

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <div className="bg-white">
        <AboutHero />
        <OrganizationSection />
        <RepresentativesGrid />
      </div>
    </>
  )
}
```

### 11. 🛒 API Routes para Productos

**src/app/api/products/route.ts**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import { products } from '@/data/products'
import { ProductFilters } from '@/types/product'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  
  // Extract filters from query parameters
  const category = searchParams.getAll('category')
  const minPrice = Number(searchParams.get('minPrice')) || 0
  const maxPrice = Number(searchParams.get('maxPrice')) || Infinity
  const search = searchParams.get('search') || ''
  
  // Filter products
  let filteredProducts = products.filter(product => {
    const matchesCategory = category.length === 0 || category.includes(product.category)
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice
    const matchesSearch = search === '' || 
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      product.description?.toLowerCase().includes(search.toLowerCase())
    
    return matchesCategory && matchesPrice && matchesSearch
  })
  
  return NextResponse.json({
    products: filteredProducts,
    total: filteredProducts.length,
    filters: {
      categories: [...new Set(products.map(p => p.category))],
      priceRange: [
        Math.min(...products.map(p => p.price)),
        Math.max(...products.map(p => p.price))
      ],
    }
  })
}
```

### 12. 🎣 Custom Hooks

**src/hooks/useCart.ts**
```typescript
import { useStore } from '@/lib/store'
import { Product } from '@/types/product'
import { toast } from 'sonner'

export function useCart() {
  const {
    cart,
    isCartOpen,
    addToCart: addToCartStore,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    getCartTotal,
    getCartItemCount,
  } = useStore()

  const addToCart = (
    product: Product,
    quantity = 1,
    options?: { selectedSize?: string; selectedColor?: string }
  ) => {
    addToCartStore(product, quantity, options)
    toast.success(`${product.title} añadido al carrito`)
  }

  const removeItem = (itemId: string) => {
    removeFromCart(itemId)
    toast.success('Producto eliminado del carrito')
  }

  const updateItemQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId)
      return
    }
    updateQuantity(itemId, quantity)
  }

  const clearAllItems = () => {
    clearCart()
    toast.success('Carrito vaciado')
  }

  return {
    cart,
    isCartOpen,
    total: getCartTotal(),
    itemCount: getCartItemCount(),
    addToCart,
    removeItem,
    updateItemQuantity,
    clearAllItems,
    toggleCart,
  }
}
```

### 13. 📱 Componente Navigation Actualizado

**src/components/layout/Navigation.tsx**
```typescript
'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Navigation() {
  const pathname = usePathname()
  
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center space-x-8 py-2">
          <Link href="/shop">
            <Button
              variant="ghost"
              className={`rounded-none px-4 py-2 ${
                pathname === '/shop' || pathname === '/'
                  ? 'border-b-2 border-yellow-500 bg-yellow-50 text-black' 
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Shop
            </Button>
          </Link>
          <Link href="/about">
            <Button
              variant="ghost"
              className={`rounded-none px-4 py-2 ${
                pathname === '/about'
                  ? 'border-b-2 border-yellow-500 bg-yellow-50 text-black' 
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              About
            </Button>
          </Link>
        </nav>
      </div>
    </div>
  )
}
```

### 14. 🚀 Scripts de Desarrollo y Producción

**package.json scripts adicionales**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "build-analyze": "ANALYZE=true npm run build",
    "export": "next export",
    "generate-sitemap": "next-sitemap"
  }
}
```

### 15. 🔒 Variables de Entorno

**.env.local**
```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="FIFA Store"

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# APIs
NEXT_PUBLIC_API_URL=http://localhost:3000/api
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...

# Database (si usas base de datos)
DATABASE_URL=postgresql://...

# External Services
UNSPLASH_ACCESS_KEY=your_unsplash_key
```

### 16. 📦 Deploy en Vercel

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login a Vercel
vercel login

# Deploy a preview
vercel

# Deploy a producción
vercel --prod

# Configurar dominios personalizados
vercel domains add store.fifa.com
```

### 17. ⚡ Optimizaciones de Rendimiento

**src/lib/utils.ts - Funciones de utilidad**
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number, currency = 'USD') {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
  }).format(price)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
```

### 18. 🧪 Testing Setup (Opcional)

```bash
# Instalar dependencias de testing
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D jest jest-environment-jsdom
npm install -D @types/jest
```

**jest.config.js**
```javascript
const nextJest = require('next/jest')

const createJestConfig = nextJest({
  dir: './',
})

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testEnvironment: 'jest-environment-jsdom',
}

module.exports = createJestConfig(customJestConfig)
```

## ✅ Checklist Final

- [ ] Configuración inicial de Next.js completada
- [ ] Estructura de directorios organizada
- [ ] Componentes UI instalados y configurados
- [ ] Manejo de estado global implementado
- [ ] Sistema de tipos TypeScript definido
- [ ] Layouts y páginas creados
- [ ] Navegación entre páginas funcional
- [ ] API routes implementadas
- [ ] Custom hooks creados
- [ ] Optimizaciones de rendimiento aplicadas
- [ ] Variables de entorno configuradas
- [ ] Deploy configurado

## 🎯 Próximos Pasos Sugeridos

1. **Implementar autenticación** con NextAuth.js
2. **Añadir base de datos** con Prisma + PostgreSQL
3. **Integrar pagos** con Stripe
4. **Implementar búsqueda avanzada** con Algolia
5. **Añadir internacionalización** con next-i18next
6. **Configurar analytics** con Google Analytics
7. **Implementar PWA** para experiencia móvil
8. **Añadir tests unitarios** con Jest y Testing Library

Esta guía proporciona una base sólida y escalable para la FIFA Store en Next.js con TypeScript, siguiendo las mejores prácticas de desarrollo web moderno.
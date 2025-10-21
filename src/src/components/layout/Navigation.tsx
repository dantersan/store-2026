'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from "../ui/button"

export function Navigation() {
  const pathname = usePathname()
  
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center space-x-8 py-2">
          <Link href="/">
            <Button
              variant="ghost"
              className={`rounded-none px-4 py-2 ${
                pathname === '/'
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
import { Search } from "lucide-react";
import { Button } from "../ui/button";

export function Header() {
  return (
    <header className="bg-black text-white">
      {/* Top navigation bar */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="bg-white text-black px-3 py-1 font-bold">FIFA</div>
            <span className="font-bold">STORE</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Button variant="ghost" className="text-white hover:text-gray-300 bg-yellow-500 hover:bg-yellow-600 text-black font-medium">
              COMPRAR POR
            </Button>
            <Button variant="ghost" className="text-white hover:text-gray-300">
              COPA MUNDIAL
            </Button>
            <Button variant="ghost" className="text-white hover:text-gray-300">
              CAMISETAS
            </Button>
            <Button variant="ghost" className="text-white hover:text-gray-300">
              ROPA
            </Button>
            <Button variant="ghost" className="text-white hover:text-gray-300">
              ARTÍCULOS DE RECUERDO
            </Button>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-white hover:text-gray-300">
            CARRITO
          </Button>
          <Button variant="ghost" className="text-white hover:text-gray-300">
            INICIAR SESIÓN
          </Button>
        </div>
      </div>
      
      {/* Search and filter bar */}
      <div className="bg-gray-100 text-black px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <input 
                placeholder="Búsqueda" 
                className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="bg-yellow-500 text-black px-3 py-1 rounded text-sm">Filtro</span>
              <span className="text-gray-600">Mayor precio</span>
              <span className="text-gray-600">Menor precio</span>
              <span className="text-gray-600">Valoración</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
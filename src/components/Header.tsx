import { ShoppingCart, Menu, Search } from "lucide-react";
import { Input } from "./ui/input";

type HeaderProps = {
  cantidadTotal: number;
  onCartClick: () => void;
  onSearchChange: (valor: string) => void;
  onToggleMenu: () => void;
};

export function Header({ cantidadTotal, onCartClick, onSearchChange, onToggleMenu }: HeaderProps) {
  return (
    <header className="bg-black text-white px-6 py-3 flex items-center justify-between">
      {/* Menú hamburguesa */}
      <button onClick={onToggleMenu} className="md:hidden">
        <Menu size={24} />
      </button>

      {/* Logo */}
      <div className="flex items-center space-x-2 font-bold text-lg">
        <span className="bg-white text-black px-2 py-1 rounded">FIFA</span>
        <span>STORE</span>
      </div>

      {/* Barra de búsqueda centrada */}
      <div className="flex-1 mx-6 hidden md:flex justify-center">
        <div className="relative w-full max-w-md">
          <Input
            placeholder="Buscar productos..."
            className="w-full pr-10 text-black"
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        </div>
      </div>

      {/* Icono carrito */}
      <button onClick={onCartClick} className="relative">
        <ShoppingCart size={24} />
        {cantidadTotal > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full px-1.5 py-0.5">
            {cantidadTotal}
          </span>
        )}
      </button>
    </header>
  );
}

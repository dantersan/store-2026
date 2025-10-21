import { Button } from "./ui/button";

interface NavigationProps {
  currentPage: 'shop' | 'about';
  onPageChange: (page: 'shop' | 'about') => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center space-x-8 py-2">
          <Button
            variant="ghost"
            onClick={() => onPageChange('shop')}
            className={`rounded-none px-4 py-2 ${
              currentPage === 'shop' 
                ? 'border-b-2 border-yellow-500 bg-yellow-50 text-black' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            Shop
          </Button>
          <Button
            variant="ghost"
            onClick={() => onPageChange('about')}
            className={`rounded-none px-4 py-2 ${
              currentPage === 'about' 
                ? 'border-b-2 border-yellow-500 bg-yellow-50 text-black' 
                : 'text-gray-600 hover:text-black'
            }`}
          >
            About
          </Button>
        </nav>
      </div>
    </div>
  );
}
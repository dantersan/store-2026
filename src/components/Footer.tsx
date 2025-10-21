import { Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

interface FooterProps {
  onAboutClick?: () => void;
}

export function Footer({ onAboutClick }: FooterProps) {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Social media and payment */}
          <div className="space-y-4">
            <div className="flex space-x-4">
              <Twitter className="h-5 w-5" />
              <Instagram className="h-5 w-5" />
              <Youtube className="h-5 w-5" />
              <Linkedin className="h-5 w-5" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="bg-white text-black px-2 py-1 text-xs font-bold">VISA</div>
              <span className="text-xs">Verified by Visa</span>
            </div>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-bold mb-4">Información</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Accesibilidad</a></li>
              <li><a href="#" className="hover:text-white">Política de cookies</a></li>
              <li><a href="#" className="hover:text-white">Política de privacidad</a></li>
              <li><a href="#" className="hover:text-white">Términos y condiciones</a></li>
              <li><a href="#" className="hover:text-white">Configuración de cookies</a></li>
              {/* Nuevo link About */}
              <li>
                <button
                  className="hover:text-white"
                  onClick={onAboutClick}
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Soporte</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">FAQs</a></li>
              <li><a href="#" className="hover:text-white">Ayuda</a></li>
              <li><a href="#" className="hover:text-white">Contáctanos</a></li>
              <li><a href="#" className="hover:text-white">Política de cancelaciones</a></li>
              <li><a href="#" className="hover:text-white">Devoluciones</a></li>
            </ul>
          </div>

          {/* Region */}
          <div>
            <h4 className="font-bold mb-4">Región</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">English</a></li>
              <li><a href="#" className="hover:text-white">Français</a></li>
              <li><a href="#" className="hover:text-white">Italiano</a></li>
              <li><a href="#" className="hover:text-white">Deutsch</a></li>
              <li><a href="#" className="hover:text-white">Português</a></li>
              <li><a href="#" className="hover:text-white">عربي</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="bg-yellow-500 p-2 rounded">
              <div className="bg-white text-black px-2 py-1 text-xs font-bold">FIFA</div>
            </div>
            <div className="text-white font-bold text-xl">FIFA</div>
          </div>
          <p className="text-sm text-gray-400">
            Copyright © 2024 FIFA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

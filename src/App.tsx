import React, { useState } from "react";
import { Header } from "./components/Header";
import { ProductCard } from "./components/ProductCard";
import { Footer } from "./components/Footer";
import { motion, AnimatePresence } from "framer-motion";

// 🖼️ Imágenes (ajusta rutas si usas Figma assets)
import trophy1 from "./assets/trophy1.png";
import product2 from "./assets/product2.png";
import product3 from "./assets/product3.png";
import product4 from "./assets/product4.png";
import product5 from "./assets/product5.png";
import product6 from "./assets/product6.png";

type Product = {
  id: string;
  title: string;
  price: number;
  image: string;
};

const PRODUCTS: Product[] = [
  { id: "1", title: "Réplica trofeo Jules Rimet 50 mm", price: 85.0, image: trophy1 },
  { id: "2", title: "Réplica trofeo Jules Rimet 185 mm", price: 185.0, image: product2 },
  { id: "3", title: "Llavero oficial Copa Mundial 2026", price: 12.0, image: product3 },
  { id: "4", title: "Camiseta México Gold - Hombre", price: 160.0, image: product4 },
  { id: "5", title: "Camiseta USMNT Nike manga larga", price: 69.99, image: product5 },
  { id: "6", title: "Camiseta Canadá Visitante Nike 2024", price: 68.97, image: product6 },
];

export default function App() {
  const [carrito, setCarrito] = useState<(Product & { cantidad: number })[]>([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [menuAbierto, setMenuAbierto] = useState(false);

  const agregarAlCarrito = (producto: Product) => {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarProducto = (id: string) => {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  };

  const cantidadTotal = carrito.reduce((sum, item) => sum + item.cantidad, 0);
  const total = carrito.reduce((sum, item) => sum + item.price * item.cantidad, 0).toFixed(2);

  const productosFiltrados = PRODUCTS.filter((p) =>
    p.title.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cantidadTotal={cantidadTotal}
        onCartClick={() => setMostrarCarrito(true)}
        onSearchChange={(valor) => setBusqueda(valor)}
        onToggleMenu={() => setMenuAbierto(!menuAbierto)}
      />

      {/* Panel lateral (Categorías) - versión móvil */}
      <AnimatePresence>
        {menuAbierto && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-40 z-40"
              onClick={() => setMenuAbierto(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl p-4"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <h3 className="font-semibold text-lg mb-3">Categorías</h3>
              <ul className="space-y-2 text-gray-700">
                <li>Camisetas</li>
                <li>Ropa</li>
                <li>Accesorios</li>
                <li>Artículos de recuerdo</li>
              </ul>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Grid de productos */}
      <main className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map((p) => (
            <ProductCard
              key={p.id}
              {...p}
              onAddToCart={() => agregarAlCarrito(p)}
              onBuyNow={() => alert(`Compra realizada: ${p.title}`)}
            />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No se encontraron productos.</p>
        )}
      </main>

      <Footer />

      {/* Panel del carrito */}
      <AnimatePresence>
        {mostrarCarrito && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-30 z-40"
              onClick={() => setMostrarCarrito(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-xl p-5 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-semibold text-lg">Tu carrito</h2>
                <button onClick={() => setMostrarCarrito(false)}>✕</button>
              </div>

              <div className="flex-1 overflow-y-auto">
                {carrito.length === 0 ? (
                  <p className="text-gray-600">Tu carrito está vacío.</p>
                ) : (
                  <ul className="divide-y">
                    {carrito.map((item) => (
                      <li key={item.id} className="flex items-center py-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-12 h-12 object-contain rounded mr-3"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{item.title}</p>
                          <p className="text-xs text-gray-500">
                            {item.cantidad} × ${item.price}
                          </p>
                        </div>
                        <button
                          onClick={() => eliminarProducto(item.id)}
                          className="text-gray-500 hover:text-red-500"
                        >
                          🗑️
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {carrito.length > 0 && (
                <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between font-semibold mb-3">
                    <span>Total:</span>
                    <span>${total}</span>
                  </div>
                  <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900">
                    Finalizar compra
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

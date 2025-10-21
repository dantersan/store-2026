import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { Sidebar } from "@/components/shop/Sidebar";
import { ProductCard } from "@/components/shop/ProductCard";
import { Footer } from "@/components/layout/Footer";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600">Examples/Shop</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
}
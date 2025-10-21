import { Header } from "@/components/layout/Header";
import { Navigation } from "@/components/layout/Navigation";
import { About } from "@/components/about/About";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      
      <About />
      
      <Footer />
    </div>
  );
}
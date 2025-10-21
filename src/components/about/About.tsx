import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Card, CardContent } from "../ui/card";

export function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl mb-4">Acerca de nosotros</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fédération Internationale de Football Association (FIFA)
        </p>
      </div>

      {/* Building Images Section */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="aspect-video rounded-lg overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1659384897548-db5a6eaceb0e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxGSUZBJTIwaGVhZHF1YXJ0ZXJzJTIwYnVpbGRpbmclMjBtb2Rlcm4lMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzU4MTQxOTU1fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="FIFA Headquarters"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="aspect-video rounded-lg overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651420952022-2d2e666e87df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMGJ1aWxkaW5nJTIwRklGQSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NTgxNDE5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="FIFA Modern Architecture"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Organization Section */}
      <div className="mb-16">
        <h2 className="text-3xl mb-8">Organización</h2>
        
        <div className="space-y-6">
          {/* Gianni Infantino */}
          <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1584940120505-117038d90b05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc1ODA0MDAwNXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Gianni Infantino"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Gianni Infantino</h3>
              <p className="text-blue-600 text-sm mb-2">Presidente de la FIFA</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Gianni Infantino es el noveno presidente de la FIFA, elegido el 26 de febrero de 2016 en el 66° 
                Congreso de la FIFA en Zúrich. Como presidente, ha liderado importantes reformas en el fútbol mundial.
              </p>
            </div>
          </div>

          {/* Mattias Grafström */}
          <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1656453260540-268a06c29c73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW5pb3IlMjBidXNpbmVzcyUyMGxlYWRlciUyMGV4ZWN1dGl2ZSUyMHN1aXR8ZW58MXx8fHwxNzU4MTQxOTg0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Mattias Grafström"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Mattias Grafström</h3>
              <p className="text-blue-600 text-sm mb-2">Secretario General</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Mattias Grafström es el Secretario General de la FIFA, responsable de la gestión operativa diaria 
                de la organización y la implementación de las decisiones del Consejo de la FIFA.
              </p>
            </div>
          </div>

          {/* Consejo de la FIFA */}
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1589639293663-f9399bb41721?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMHNvY2NlciUyMGV4ZWN1dGl2ZSUyMGJvYXJkJTIwcm9vbXxlbnwxfHx8fDE3NTgxNDE5OTV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Consejo de la FIFA"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Consejo de la FIFA</h3>
              <p className="text-blue-600 text-sm mb-2">Órgano ejecutivo</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                El Consejo de la FIFA es el órgano principal ejecutivo y administrativo de la FIFA. Sus miembros 
                son elegidos por el Congreso de la FIFA y representan las seis confederaciones continentales.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Representatives Section */}
      <div className="mb-16">
        <h2 className="text-3xl mb-8">Representantes</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">AFC</span>
            </div>
            <h3 className="font-semibold">Salman Bin Ibrahim Al-Khalifa</h3>
            <p className="text-sm text-gray-600">AFC (Asia)</p>
          </div>
          
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">UEFA</span>
            </div>
            <h3 className="font-semibold">Aleksander Čeferin</h3>
            <p className="text-sm text-gray-600">UEFA (Europa)</p>
          </div>
          
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">CAF</span>
            </div>
            <h3 className="font-semibold">Patrice Motsepe</h3>
            <p className="text-sm text-gray-600">CAF (África)</p>
          </div>
          
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-red-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">CONCACAF</span>
            </div>
            <h3 className="font-semibold">Victor Montagliani</h3>
            <p className="text-sm text-gray-600">CONCACAF (Norte y Centroamérica)</p>
          </div>
          
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-yellow-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">CONMEBOL</span>
            </div>
            <h3 className="font-semibold">Alejandro Domínguez</h3>
            <p className="text-sm text-gray-600">CONMEBOL (Sudamérica)</p>
          </div>
          
          <div className="text-center">
            <div className="w-32 h-32 mx-auto mb-4 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">OFC</span>
            </div>
            <h3 className="font-semibold">Lambert Maltock</h3>
            <p className="text-sm text-gray-600">OFC (Oceanía)</p>
          </div>
        </div>
      </div>
    </div>
  );
}
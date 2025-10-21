import Image from 'next/image';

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
        <div className="aspect-video rounded-lg overflow-hidden relative">
          <Image
            src="https://images.unsplash.com/photo-1746393464106-2c45a09f7ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZyUyMGNvcnBvcmF0ZSUyMGhlYWRxdWFydGVyc3xlbnwxfHx8fDE3NTg2MDcyODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="FIFA Headquarters"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="aspect-video rounded-lg overflow-hidden relative">
          <Image
            src="https://images.unsplash.com/photo-1634412114581-6376e49ef8e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGFzcyUyMGJ1aWxkaW5nJTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc1ODY0NTMxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="FIFA Modern Architecture"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      {/* Organization Section */}
      <div className="mb-16">
        <h2 className="text-3xl mb-8">Organización</h2>
        
        <div className="space-y-6">
          {/* Gianni Infantino */}
          <div className="flex items-start space-x-4 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 relative">
              <Image
                src="https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc1ODYzODE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gianni Infantino"
                fill
                className="object-cover"
                sizes="64px"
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
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 relative">
              <Image
                src="https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc1ODYzODE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mattias Grafström"
                fill
                className="object-cover"
                sizes="64px"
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
            <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 relative">
              <Image
                src="https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc1ODYzODE1NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Consejo de la FIFA"
                fill
                className="object-cover"
                sizes="64px"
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
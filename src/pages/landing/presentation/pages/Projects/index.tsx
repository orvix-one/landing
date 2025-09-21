import LandingLayout from '@/layouts/Landing';

export default function Projects() {
  return (
    <LandingLayout>
      <div className="projects-page">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">Nuestros Proyectos</h1>
          <p className="text-lg text-gray-600 mb-8">
            Descubre algunos de los proyectos más destacados que hemos desarrollado.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="project-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">E-commerce Platform</h3>
                <p className="text-gray-600 mb-4">
                  Plataforma de comercio electrónico desarrollada con React y Node.js.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">React</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                    Node.js
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm">
                    MongoDB
                  </span>
                </div>
              </div>
            </div>

            <div className="project-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Mobile Banking App</h3>
                <p className="text-gray-600 mb-4">
                  Aplicación móvil de banca digital con funcionalidades avanzadas.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                    React Native
                  </span>
                  <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-sm">
                    Firebase
                  </span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
                    TypeScript
                  </span>
                </div>
              </div>
            </div>

            <div className="project-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Corporate Website</h3>
                <p className="text-gray-600 mb-4">
                  Sitio web corporativo con diseño moderno y optimizado para SEO.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                    Next.js
                  </span>
                  <span className="bg-pink-100 text-pink-800 px-2 py-1 rounded text-sm">
                    Tailwind CSS
                  </span>
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-sm">
                    Vercel
                  </span>
                </div>
              </div>
            </div>

            <div className="project-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">Analytics Dashboard</h3>
                <p className="text-gray-600 mb-4">
                  Dashboard interactivo para análisis de datos con visualizaciones avanzadas.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded text-sm">
                    Vue.js
                  </span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">D3.js</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                    Python
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LandingLayout>
  );
}

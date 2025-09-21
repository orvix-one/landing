import LandingLayout from '@/layouts/Landing';

export default function Blog() {
  return (
    <LandingLayout>
      <div className="blog-page">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">Blog</h1>
          <p className="text-lg text-gray-600 mb-8">
            Mantente al día con las últimas tendencias en tecnología y desarrollo.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">15 Sep 2024</div>
                <h3 className="text-xl font-semibold mb-3">
                  Las Mejores Prácticas para React en 2024
                </h3>
                <p className="text-gray-600 mb-4">
                  Descubre las técnicas más actuales para desarrollar aplicaciones React eficientes
                  y escalables.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">React</span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>

            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">10 Sep 2024</div>
                <h3 className="text-xl font-semibold mb-3">
                  Introducción a TypeScript para JavaScript Developers
                </h3>
                <p className="text-gray-600 mb-4">
                  Una guía completa para migrar de JavaScript a TypeScript y aprovechar sus
                  beneficios.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                    TypeScript
                  </span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>

            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">5 Sep 2024</div>
                <h3 className="text-xl font-semibold mb-3">
                  Optimización de Performance en Aplicaciones Web
                </h3>
                <p className="text-gray-600 mb-4">
                  Técnicas avanzadas para mejorar la velocidad y rendimiento de tus aplicaciones
                  web.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                    Performance
                  </span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>

            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">1 Sep 2024</div>
                <h3 className="text-xl font-semibold mb-3">
                  Arquitectura de Microservicios con Node.js
                </h3>
                <p className="text-gray-600 mb-4">
                  Cómo diseñar y implementar una arquitectura de microservicios escalable con
                  Node.js.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                    Node.js
                  </span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>

            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">28 Ago 2024</div>
                <h3 className="text-xl font-semibold mb-3">
                  Seguridad en Aplicaciones Web: Guía Esencial
                </h3>
                <p className="text-gray-600 mb-4">
                  Mejores prácticas para proteger tus aplicaciones web contra las amenazas más
                  comunes.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm">
                    Seguridad
                  </span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>

            <article className="blog-card bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 bg-gray-300" />
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">25 Ago 2024</div>
                <h3 className="text-xl font-semibold mb-3">El Futuro del Desarrollo Frontend</h3>
                <p className="text-gray-600 mb-4">
                  Tendencias y tecnologías emergentes que están transformando el desarrollo
                  frontend.
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm">
                    Frontend
                  </span>
                  <a href="#" className="text-blue-600 hover:text-blue-800">
                    Leer más →
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </LandingLayout>
  );
}

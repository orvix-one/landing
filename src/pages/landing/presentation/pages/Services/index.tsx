import LandingLayout from '@/layouts/Landing';

export default function Services() {
  return (
    <LandingLayout>
      <div className="services-page">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-8">Nuestros Servicios</h1>
          <p className="text-lg text-gray-600 mb-8">
            Ofrecemos soluciones digitales innovadoras para impulsar tu negocio.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="service-card bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Desarrollo Web</h3>
              <p className="text-gray-600">
                Creamos sitios web modernos y funcionales adaptados a tus necesidades.
              </p>
            </div>

            <div className="service-card bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Aplicaciones Móviles</h3>
              <p className="text-gray-600">
                Desarrollamos apps nativas e híbridas para iOS y Android.
              </p>
            </div>

            <div className="service-card bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-4">Consultoría Digital</h3>
              <p className="text-gray-600">
                Te ayudamos a definir la mejor estrategia digital para tu empresa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </LandingLayout>
  );
}

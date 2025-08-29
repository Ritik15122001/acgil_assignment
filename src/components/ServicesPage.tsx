import { Header } from './Header';
import { Footer } from './Footer';

export function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-8">
              This is the Services Page
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive range of technology services designed to accelerate your business growth 
              and digital transformation journey.
            </p>
            
            <div className="mt-16 p-8 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Coming Soon</h2>
              <p className="text-gray-600">
                We're currently developing detailed service pages. Check back soon for comprehensive 
                information about our AI Analytics, Cloud Solutions, Security Services, and Consulting offerings.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
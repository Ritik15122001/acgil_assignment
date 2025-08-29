import { Header } from './Header';
import { Footer } from './Footer';

export function ProductsPage() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-gray-900 mb-8">
              This is the Products Page
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our innovative product portfolio designed to streamline operations and enhance business efficiency 
              across various industries and use cases.
            </p>
            
            <div className="mt-16 p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Product Showcase</h2>
              <p className="text-gray-600">
                Our product catalog is being updated with the latest solutions. Visit again soon to learn about 
                our flagship products and how they can benefit your organization.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
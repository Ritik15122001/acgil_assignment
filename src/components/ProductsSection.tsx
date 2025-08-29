import { 
  Settings, 
  Network, 
  Headphones, 
  Building2, 
  Stethoscope, 
  FlaskConical, 
  ShoppingCart, 
  Recycle,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from './ui/card';

export function ProductsSection() {
  const products = [
    {
      icon: Settings,
      title: 'Manufacturing ERP',
      description: 'Customized Cloud hosted ERP solution from ACGIL is suitable for all sized manufacturing companies...',
    },
    {
      icon: Network,
      title: 'Supply Chain Management (SCM)',
      description: 'Fully integrated supply chain management software to manage supply chain planning, inventory...',
    },
    {
      icon: Headphones,
      title: 'CRM - Lead Management & Service Management',
      description: 'Online CRM software is an integrated system that manages sales and marketing relation, QC services...',
    },
    {
      icon: Building2,
      title: 'ERP for Real Estate, EPC & Infra Companies',
      description: 'Online ERP for Construction by ACGIL is a reliable business management software that caters...',
    },
    {
      icon: Stethoscope,
      title: 'Hospital Management System (HMIS)',
      description: 'Hospital Management Information System (HMIS or HIS) is primarily meant...',
    },
    {
      icon: FlaskConical,
      title: 'Calibration / Testing Labs',
      description: 'Best calibration management software to manage calibration & testing labs activities smartly...',
    },
    {
      icon: ShoppingCart,
      title: 'Buying House Agencies',
      description: 'Cloud ERP solution for buying house and agency that provide alerts for Time & Activity (TnA), generate...',
    },
    {
      icon: Recycle,
      title: 'Solid, Liquid / Hazardous Waste Management ERP',
      description: 'ACGIL offers an integrated ERP solution covering effluent treatment plant, solid waste disposal, analytical...',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-500 font-medium mb-4 tracking-wide uppercase">
            What We Have
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {products.map((product, index) => {
            const IconComponent = product.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border border-gray-200"
              >
                <CardContent className="p-6 text-center">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 min-h-[3.5rem] flex items-center justify-center">
                    {product.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed mb-4 min-h-[4rem]">
                    {product.description}
                  </p>

                  {/* Learn More Link */}
                  <button className="inline-flex items-center text-cyan-500 hover:text-cyan-600 font-medium text-sm transition-colors duration-200 group-hover:text-cyan-700">
                    LEARN MORE
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Our Clients Section Header */}
        <div className="text-center pt-16 border-t border-gray-200">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Clients
          </h2>
        </div>
      </div>
    </section>
  );
}
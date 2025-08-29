import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './image/ImageWithFallback';

export function CTASection() {
  const benefits = [
    'Increase efficiency by 40%',
    'Reduce operational costs',
    'Scale seamlessly',
    '24/7 expert support',
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='7'/%3E%3Ccircle cx='53' cy='7' r='7'/%3E%3Ccircle cx='30' cy='30' r='7'/%3E%3Ccircle cx='7' cy='53' r='7'/%3E%3Ccircle cx='53' cy='53' r='7'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
                Ready to Transform
                <span className="block text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">
                  Your Business?
                </span>
              </h2>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Join thousands of successful companies who have revolutionized their operations 
                with our cutting-edge solutions. Start your transformation journey today.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100 group">
                Get Started Today
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-gray-900">
                Schedule Consultation
              </Button>
            </div>

            {/* Trust Badge */}
            <div className="pt-8 border-t border-gray-700">
              <p className="text-sm text-gray-400 mb-2">Trusted by industry leaders</p>
              <div className="flex items-center space-x-6 text-gray-500">
                <span className="font-semibold">Fortune 500</span>
                <span>•</span>
                <span className="font-semibold">Enterprise</span>
                <span>•</span>
                <span className="font-semibold">Startups</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1NjQzOTk4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business team collaboration"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
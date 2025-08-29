//@ts-ignore
//@ts-nocheck
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ImageWithFallback } from './image/ImageWithFallback';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from './ui/carousel';

export function USPSolutionsSection() {
  const uspFeatures = [
    'Optimum use of manpower resource',
    'Ease in Operations',
    'First-time-right operations 100%',
    'Built to Grow',
    'Seamlessly integrated Solution',
    'Single system for all operations'
  ];

  const clientTestimonials = [
    {
      id: 1,
      company: 'FOCUS',
      logo: 'F',
      logoColors: 'from-green-400 to-green-600',
      innerLogoColors: 'from-green-500 to-green-700',
      testimonial: 'This is to acknowledge that Dr. Sarah Khoud had been to the FOCUS Hospital, Accra, Ghana during August 2017...',
      author: 'Mr. Leticia Osai – Poku',
      position: 'Chief Administrative Officer',
      companyFull: 'FOCUS',
      subtitle: '(Foundation for Orthopaedics and Complex Spine)',
      location: 'Accra, Ghana'
    },
    {
      id: 2,
      company: 'AIIMS',
      logo: 'AIIMS',
      logoColors: 'from-blue-400 to-blue-600',
      innerLogoColors: 'from-blue-500 to-blue-700',
      testimonial: 'I appreciate Ms ACGIL Infotech Ltd. For the successful Development and Installation...',
      author: 'Dr. T.Velpian',
      position: 'Officer-in-Charge and Associate Professor',
      companyFull: 'Dr. Rajendra Prasad Centre for Ophthalmic Sciences',
      subtitle: 'AIIMS (All India Institute of Medical Sciences)',
      location: 'New Delhi'
    },
    {
      id: 3,
      company: 'HOSPITAL',
      logo: 'H',
      logoColors: 'from-purple-400 to-purple-600',
      innerLogoColors: 'from-purple-500 to-purple-700',
      testimonial: 'ACGIL Infotech has provided us with an excellent Hospital Management System...',
      author: 'Dr. Rajesh Kumar',
      position: 'Chief Medical Officer',
      companyFull: 'City General Hospital',
      subtitle: 'Multi-Specialty Healthcare Center',
      location: 'Mumbai, India'
    },
    {
      id: 4,
      company: 'TECHCORP',
      logo: 'T',
      logoColors: 'from-orange-400 to-orange-600',
      innerLogoColors: 'from-orange-500 to-orange-700',
      testimonial: 'The ERP solution provided by ACGIL has transformed our business processes...',
      author: 'Ms. Priya Sharma',
      position: 'IT Director',
      companyFull: 'TechCorp Solutions',
      subtitle: 'Enterprise Technology Solutions',
      location: 'Bangalore, India'
    }
  ];

  return (
    <div className="bg-white">
      <section className="py-16 bg-gray-50">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
               <ImageWithFallback 
                src="https://images.unsplash.com/photo-1590098563837-5e7669b27e55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="We Provide Truly Prominent IT Solutions For Your Success"
                className="w-full h-auto mx-auto rounded-lg shadow-lg max-w-full"
              />
            </div>
            <div>
              <div className="mb-8">
                <p className="text-teal-500 font-medium mb-4 tracking-wide uppercase text-sm">
                  — USP OF OUR SOLUTIONS
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                  We Provide Truly Prominent IT Solutions For Your Success
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {uspFeatures.map((feature, i) => (
                  <div key={i} className="bg-white rounded-lg p-4 shadow-sm border break-words">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-teal-500 rounded-full mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hide entire section on small screens (mobile) */}
      <section className="hidden lg:block py-16">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Form */}
            <div className="w-full">
              <Card className="bg-teal-600 text-white rounded-lg border-0 shadow-lg">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <p className="text-teal-200 uppercase tracking-wide text-sm mb-2">— Interested in our solutions? —</p>
                    <h3 className="text-2xl font-extrabold">Send Your Requirements</h3>
                  </div>
                  <form className="space-y-6">
                    <Input type="text" placeholder="Full Name" className="w-full rounded p-3 text-gray-900" />
                    <Input type="email" placeholder="Email Address" className="w-full rounded p-3 text-gray-900" />
                    <Input type="tel" placeholder="Mobile Number" className="w-full rounded p-3 text-gray-900" />
                    <Button className="w-full bg-white text-teal-600 hover:bg-gray-100 font-semibold" type="submit">Send</Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Testimonials */}
            <div>
              <h3 className="text-center text-3xl font-bold mb-10">What Our Clients Say</h3>
              <div className="relative overflow-hidden">
                <Carousel className="w-full">
                  <CarouselContent>
                    {clientTestimonials.map(client => (
                      <CarouselItem key={client.id} className="p-4 max-w-full break-words">
                        <Card className="bg-white rounded shadow-sm break-words">
                          <CardContent>
                            <div className="flex flex-col sm:flex-row items-center sm:items-start space-x-0 sm:space-x-6 space-y-6 sm:space-y-0">
                              <div className="flex-shrink-0 mx-auto sm:mx-0">
                                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${client.logoColors} flex items-center justify-center`}>
                                  <div className={`w-16 h-16 rounded-full bg-white flex items-center justify-center`}>
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${client.innerColors} flex items-center justify-center`}>
                                      <span className="text-white font-bold">{client.logo}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="flex-1 text-center sm:text-left">
                                <p className="text-gray-600 mb-4">{client.testimonial}</p>
                                <div className="text-right">
                                  <p className="font-semibold text-gray-900">{client.author} ({client.position})</p>
                                  <p className="text-teal-600">{client.companyFull}</p>
                                  {client.subtitle && <p className="text-gray-500">{client.subtitle}</p>}
                                  <p className="text-gray-500">{client.location}</p>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-0" />
                  <CarouselNext className="right-0" />
                </Carousel>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

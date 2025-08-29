import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { motion } from 'motion/react';
import { 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Target, 
  Shield, 
  Layers,
  RefreshCw,
  Monitor
} from 'lucide-react';

export function ClientSolutionsSection() {
  const uspFeatures = [
    {
      icon: Users,
      title: 'Optimum use of manpower resource',
      description: 'Maximize your team efficiency with intelligent resource allocation and automated workflows',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      icon: Zap,
      title: 'Ease in Operations',
      description: 'Streamline complex processes with intuitive interfaces and automated solutions',
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600'
    },
    {
      icon: Target,
      title: 'First-time-right operations 100%',
      description: 'Achieve perfect accuracy with built-in validation and error prevention systems',
      color: 'from-orange-500 to-amber-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      icon: TrendingUp,
      title: 'Built to Grow',
      description: 'Scale seamlessly with flexible architecture designed for expanding businesses',
      color: 'from-purple-500 to-violet-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      icon: Layers,
      title: 'Seamlessly integrated Solution',
      description: 'Connect all your systems with unified data flow and real-time synchronization',
      color: 'from-rose-500 to-pink-500',
      bgColor: 'bg-rose-50',
      iconColor: 'text-rose-600'
    },
    {
      icon: Monitor,
      title: 'Single system for all operations',
      description: 'Manage everything from one centralized platform with comprehensive functionality',
      color: 'from-indigo-500 to-blue-500',
      bgColor: 'bg-indigo-50',
      iconColor: 'text-indigo-600'
    }
  ];

  const clientStats = [
    { number: '500+', label: 'Enterprise Clients', color: 'text-blue-600' },
    { number: '15+', label: 'Years of Excellence', color: 'text-teal-600' },
    { number: '1000+', label: 'Solutions Delivered', color: 'text-purple-600' },
    { number: '99.9%', label: 'Client Satisfaction', color: 'text-emerald-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-white">
      {/* Main Hero Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-100 to-transparent rounded-full opacity-50 -translate-x-36 -translate-y-36" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-teal-100 to-transparent rounded-full opacity-50 translate-x-48 translate-y-48" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-to-br from-purple-100 to-transparent rounded-full opacity-30 transform -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Section Header */}
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="inline-flex items-center justify-center mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-2 text-lg border-none shadow-lg">
                Our Clients
              </Badge>
            </motion.div>

            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              We Provide Truly{' '}
              <span className="bg-gradient-to-r from-teal-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Prominent IT Solutions
              </span>
              <br />
              For Your Success
            </motion.h1>

            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Transform your business operations with our cutting-edge technology solutions designed to drive efficiency, growth, and innovation across all industries.
            </motion.p>
          </motion.div>

          {/* Client Statistics */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {clientStats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                variants={cardVariants}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-gray-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100 to-transparent rounded-full transform translate-x-8 -translate-y-8 opacity-50" />
                  <div className="relative">
                    <div className={`text-4xl font-bold ${stat.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>
                      {stat.number}
                    </div>
                    <div className="text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* USP Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center justify-center mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-teal-500"></div>
                <span className="text-teal-600 font-semibold tracking-wider uppercase">
                  USP OF OUR SOLUTIONS
                </span>
                <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-teal-500"></div>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              We Provide Truly{' '}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                Prominent IT Solutions
              </span>
              <br />
              For Your Success
            </h2>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover the unique advantages that set our solutions apart and drive exceptional results for your business.
            </p>
          </motion.div>

          {/* USP Features Grid */}
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {uspFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="group"
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-white border border-gray-200 overflow-hidden relative">
                    <CardContent className="p-8 h-full flex flex-col">
                      {/* Background Gradient */}
                      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${feature.color} opacity-5 rounded-full transform translate-x-8 -translate-y-8 group-hover:opacity-10 transition-opacity duration-500`} />
                      
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-16 h-16 ${feature.bgColor} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 relative`}>
                        <IconComponent className={`w-8 h-8 ${feature.iconColor}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="font-bold text-xl text-gray-900 mb-4 group-hover:text-teal-700 transition-colors duration-300">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                      {/* Success Indicator */}
                      <div className="flex items-center space-x-2 mt-6 pt-4 border-t border-gray-100">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                        <span className="text-sm text-green-600 font-medium">Proven Solution</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Enhanced Call to Action */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-white via-blue-50 to-teal-50 rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-200 max-w-4xl mx-auto relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-teal-100 to-transparent rounded-full transform translate-x-20 -translate-y-20 opacity-50" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-transparent rounded-full transform -translate-x-16 translate-y-16 opacity-50" />
              </div>

              <div className="relative">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-500 via-blue-500 to-purple-600 rounded-3xl mb-8 shadow-lg">
                  <Shield className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  Ready to Experience the{' '}
                  <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                    ACGIL Advantage?
                  </span>
                </h3>

                <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                  Join hundreds of successful businesses that have transformed their operations with our innovative IT solutions. 
                  Let's discuss how we can drive your success story.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Button className="bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white px-10 py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg">
                    <Users className="w-6 h-6 mr-3" />
                    Meet Our Clients
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-2 border-gray-300 hover:border-teal-500 text-gray-700 hover:text-teal-700 hover:bg-teal-50 px-10 py-4 rounded-2xl font-semibold transition-all duration-300 text-lg"
                  >
                    <RefreshCw className="w-6 h-6 mr-3" />
                    Request Demo
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="mt-10 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>ISO Certified</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>24/7 Support</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>Cloud Ready</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>Scalable Solutions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
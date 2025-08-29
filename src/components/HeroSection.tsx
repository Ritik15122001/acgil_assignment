import { Button } from './ui/button';
import { ImageWithFallback } from './image/ImageWithFallback';
import { motion } from 'motion/react';

export function HeroSection() {
  const certifications = [
    {
      name: 'CMMI',
      subtitle: 'Capability and maturity level 3',
      color: 'blue'
    },
    {
      name: 'ISO',
      number: '20000:2018',
      subtitle: 'IT Service Management',
      color: 'blue'
    },
    {
      name: 'ISO',
      number: '27001:2022',
      subtitle: 'Information Security',
      color: 'blue'
    },
    {
      name: 'ISO',
      number: '9001:2015',
      subtitle: 'Quality Management Systems',
      color: 'blue'
    },
    {
      name: 'ISO',
      number: '13528:2015',
      subtitle: 'Health Informatics Electronic Health Record Architecture',
      color: 'red'
    },
    {
      name: 'ISO',
      number: '27795:2014',
      subtitle: 'Health Informatics Information Security Management',
      color: 'blue'
    }
  ];

  return (
    <section className="bg-gray-50 min-h-screen lg:min-h-[110vh] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-10 sm:top-20 left-4 sm:left-20 w-48 sm:w-72 h-48 sm:h-72 bg-teal-200/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-10 sm:bottom-20 right-4 sm:right-20 w-64 sm:w-96 h-64 sm:h-96 bg-blue-200/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 sm:w-80 h-48 sm:h-80 bg-purple-200/15 rounded-full blur-3xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-16 sm:pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div 
            className="space-y-6 lg:space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4 lg:space-y-6">
              <motion.h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Innovating Solutions
                <br />
                <motion.span
                  className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  for Tomorrow
                </motion.span>
              </motion.h1>
              
              <motion.div 
                className="space-y-3 lg:space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <p className="text-xl sm:text-2xl text-teal-600 font-medium">
                  Empowering Businesses with Technology
                </p>
                <p className="text-lg sm:text-xl text-gray-700 max-w-2xl">
                  Transform your organization with cutting-edge digital solutions designed to drive growth, efficiency, and innovation across all industries.
                </p>
              </motion.div>
            </div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button className="bg-teal-500 hover:bg-teal-600 text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300">
                  Get Started Today
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="outline" className="border-teal-300 text-teal-700 hover:bg-teal-50 px-6 sm:px-8 py-3 text-base sm:text-lg font-medium">
                  Explore Solutions
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 lg:pt-8 border-t border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-teal-600">1000+</div>
                <div className="text-xs sm:text-sm text-gray-600">Clients Worldwide</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">15+</div>
                <div className="text-xs sm:text-sm text-gray-600">Years Innovation</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-teal-600">24/7</div>
                <div className="text-xs sm:text-sm text-gray-600">Global Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="relative order-first lg:order-last mt-8 lg:mt-0"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwYnJhaW4lMjB0ZWNobm9sb2d5JTIwbmV0d29ya3xlbnwxfHx8fDE3NTY0NDgwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Innovation and technology solutions for tomorrow's businesses"
                className="w-full h-auto max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl mx-auto lg:ml-auto lg:mr-0 rounded-2xl shadow-2xl"
              />
            </motion.div>

            {/* Enhanced Floating Elements - Hidden on small screens */}
            <motion.div 
              className="hidden sm:block absolute -top-4 sm:-top-6 lg:-top-8 -left-4 sm:-left-6 lg:-left-8 bg-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 border border-gray-200"
              animate={{ 
                y: [0, -8, 0],
                rotate: [0, 2, 0]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="flex items-center space-x-2 lg:space-x-3">
                <div className="w-3 h-3 lg:w-4 lg:h-4 bg-green-500 rounded-full" />
                <div>
                  <div className="text-sm lg:text-lg font-bold text-gray-900">Innovation</div>
                  <div className="text-xs lg:text-sm text-gray-600">Driven</div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              className="hidden sm:block absolute -bottom-4 sm:-bottom-6 lg:-bottom-8 -right-4 sm:-right-6 lg:-right-8 bg-white rounded-xl shadow-lg p-3 sm:p-4 lg:p-6 border border-gray-200"
              animate={{ 
                y: [0, 10, 0],
                rotate: [0, -2, 0]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2
              }}
            >
              <div className="flex items-center space-x-2 lg:space-x-3">
                <div className="w-3 h-3 lg:w-4 lg:h-4 bg-teal-500 rounded-full" />
                <div>
                  <div className="text-sm lg:text-lg font-bold text-gray-900">Future</div>
                  <div className="text-xs lg:text-sm text-gray-600">Ready</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="hidden lg:block absolute top-1/3 -right-6 bg-white rounded-xl shadow-lg p-3 border border-gray-200"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8
              }}
            >
              <div className="text-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mx-auto mb-1" />
                <div className="text-xs font-semibold text-gray-800">Global</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Certifications Section */}
      <motion.div 
        className="bg-white py-12"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <p className="text-lg text-gray-700 font-medium">
              We are Internationally certified with
            </p>
          </motion.div>

          {/* Certification Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {certifications.map((cert, index) => (
              <motion.div 
                key={index} 
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Certification Logo/Badge */}
                <div className="mb-3 flex justify-center">
                  {cert.name === 'CMMI' ? (
                    <motion.div 
                      className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg"
                      whileHover={{ rotate: 5 }}
                    >
                      <span className="text-white font-bold text-sm">CMMI</span>
                    </motion.div>
                  ) : (
                    <motion.div 
                      className={`w-16 h-16 ${cert.color === 'red' ? 'bg-red-600' : 'bg-blue-600'} rounded-full flex items-center justify-center shadow-lg`}
                      whileHover={{ rotate: -5 }}
                    >
                      <div className="text-center">
                        <div className="text-white font-bold text-xs">ISO</div>
                        {cert.number && (
                          <div className="text-white text-xs">{cert.number.split(':')[0]}</div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>
                
                {/* Certification Details */}
                <div className="text-center">
                  {cert.number && (
                    <div className="text-sm font-medium text-gray-900 mb-1">
                      {cert.number}
                    </div>
                  )}
                  <div className="text-xs text-gray-600 leading-tight">
                    {cert.subtitle}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
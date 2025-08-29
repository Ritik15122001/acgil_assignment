import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  const erpQuickLinks = {
    column1: [
      { name: 'Web Based / Online ERP', href: '/erp/web-based' },
      { name: 'Cloud Hosted ERP', href: '/erp/cloud-hosted' },
      { name: 'ERP Vendors in India', href: '/erp/vendors-india' },
      { name: 'ERP on Cloud', href: '/erp/cloud' },
      { name: 'ERP Software Packages in India', href: '/erp/software-packages' },
      { name: 'ERP Solution Providers in India', href: '/erp/solution-providers' },
    ],
    column2: [
      { name: 'ERP Consultants in India', href: '/erp/consultants' },
      { name: 'ERP Implementation', href: '/erp/implementation' },
      { name: 'Construction ERP Software', href: '/erp/construction' },
      { name: 'Inventory Management', href: '/erp/inventory' },
      { name: 'HR & Payroll Management', href: '/erp/hr-payroll' },
      { name: 'Enterprise Resource Planning', href: '/erp/enterprise' },
    ],
    column3: [
      { name: 'ERP Ghaziabad', href: '/erp/ghaziabad' },
      { name: 'ERP Faridabad', href: '/erp/faridabad' },
      { name: 'ERP Delhi', href: '/erp/delhi' },
      { name: 'ERP Gurgaon', href: '/erp/gurgaon' },
      { name: 'ERP Noida', href: '/erp/noida' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const navigationLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Services', href: '/services' },
    { name: 'Article', href: '/articles' },
    { name: 'Blog', href: '/blog' },
    { name: 'Channel Partners', href: '/partners' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Career', href: '/career' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Sitemap', href: '/sitemap' },
    { name: 'Links', href: '/links' },
  ];

  const secondaryLinks = [
    { name: 'Faqs', href: '/faqs' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'News & Events', href: '/news' },
    { name: 'XML', href: '/xml' },
  ];

  return (
    <footer className="bg-slate-800 text-white">
      {/* Newsletter Subscription */}
      <div className="bg-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-white text-lg">Subscribe and get the latest updates and offers.</span>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Email" 
                className="bg-white text-black placeholder:text-gray-500 border-none w-64"
              />
              <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6">
                SUBSCRIBE
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* ERP Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-white text-xl font-semibold mb-6">ERP Quick Links</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Column 1 */}
              <div className="space-y-3">
                {erpQuickLinks.column1.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Column 2 */}
              <div className="space-y-3">
                {erpQuickLinks.column2.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              {/* Column 3 */}
              <div className="space-y-3">
                {erpQuickLinks.column3.map((link, index) => (
                  <Link
                    key={index}
                    to={link.href}
                    className="block text-gray-300 hover:text-teal-400 transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/erp/more"
                  className="block text-teal-400 hover:text-teal-300 transition-colors duration-200 text-sm font-medium"
                >
                  view more →
                </Link>
              </div>
            </div>
          </div>

          {/* CTA Buttons and Social Media */}
          <div className="space-y-6">
            <div className="space-y-4">
              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 font-semibold">
                REQUEST FOR DEMO
              </Button>
              <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 font-semibold">
                PRODUCT ENQUIRY
              </Button>
            </div>

            {/* Social Media Icons */}
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-all duration-300"
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
              {/* Pinterest icon - using a div since lucide doesn't have it */}
              <a
                href="#"
                aria-label="Pinterest"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-teal-600 transition-all duration-300"
              >
                <span className="text-sm font-bold">P</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {navigationLinks.map((link, index) => (
              <span key={index} className="flex items-center">
                <Link
                  to={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
                {index < navigationLinks.length - 1 && (
                  <span className="text-gray-500 ml-6">|</span>
                )}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm mt-4">
            {secondaryLinks.map((link, index) => (
              <span key={index} className="flex items-center">
                <Link
                  to={link.href}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
                {index < secondaryLinks.length - 1 && (
                  <span className="text-gray-500 ml-6">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Copyright © 2015 ACGIL Infotech Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
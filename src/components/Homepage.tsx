import { Header } from './Header';
import { HeroSection } from './HeroSection';
import { ServicesSection } from './ServicesSection';
import { ProductsSection } from './ProductsSection';
import { USPSolutionsSection } from './USPSolutionsSection';
import { CTASection } from './CTASection';
import { Footer } from './Footer';

export function Homepage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <USPSolutionsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
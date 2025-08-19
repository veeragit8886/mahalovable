import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesSection from '@/components/ServicesSection';

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Real Estate <span className="text-accent">Services</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto font-lora">
            Comprehensive real estate solutions tailored to your needs. From buying your first home 
            to managing your property portfolio, we provide expert guidance every step of the way.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      <Footer />
    </div>
  );
};

export default Services;
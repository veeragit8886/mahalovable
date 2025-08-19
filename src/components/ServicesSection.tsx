import { Button } from '@/components/ui/button';
import { 
  Home, 
  Building, 
  TrendingUp, 
  Calculator, 
  Users, 
  Shield,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

const ServicesSection = () => {
  const services = [
    {
      icon: Home,
      title: 'Property Buying',
      description: 'Find your perfect home or investment property with our extensive database and expert guidance.',
      features: ['Property Search', 'Market Analysis', 'Negotiation Support', 'Legal Assistance'],
      color: 'primary'
    },
    {
      icon: Building,
      title: 'Property Selling',
      description: 'Maximize your property value with our professional marketing and sales expertise.',
      features: ['Property Valuation', 'Professional Marketing', 'Buyer Screening', 'Transaction Management'],
      color: 'secondary'
    },
    {
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Make informed investment decisions with our market insights and analysis.',
      features: ['Market Research', 'ROI Analysis', 'Portfolio Planning', 'Risk Assessment'],
      color: 'accent'
    },
    {
      icon: Calculator,
      title: 'Property Valuation',
      description: 'Get accurate property valuations based on current market trends and analysis.',
      features: ['Market Comparison', 'Detailed Reports', 'Expert Assessment', 'Instant Estimates'],
      color: 'brand-light-green'
    },
    {
      icon: Users,
      title: 'Property Management',
      description: 'Comprehensive property management services for landlords and property owners.',
      features: ['Tenant Management', 'Rent Collection', 'Maintenance', 'Legal Compliance'],
      color: 'brand-light-brown'
    },
    {
      icon: Shield,
      title: 'Legal & Documentation',
      description: 'Complete legal support for all your property transactions and documentation needs.',
      features: ['Document Verification', 'Registration Support', 'Legal Clearance', 'Title Check'],
      color: 'brand-dark-green'
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Our Services</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Complete Real Estate{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto font-lora">
            From buying your first home to managing your property portfolio, we provide comprehensive 
            real estate services tailored to your needs. Our expert team ensures a smooth and 
            transparent experience at every step.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index}
                className="group bg-card rounded-xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 transform hover:-translate-y-2 border border-border/50"
              >
                {/* Icon */}
                <div className={`w-16 h-16 rounded-lg bg-${service.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className={`w-8 h-8 text-${service.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 font-lora leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button variant="professional" size="sm" className="w-full group-hover:bg-primary group-hover:text-white">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-20 pt-16 border-t border-border">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Why Choose Maha Properties Hub?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto font-lora">
              Our commitment to excellence and client satisfaction sets us apart in the real estate industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Expert Team</h4>
              <p className="text-muted-foreground font-lora">
                15+ years of combined experience in Hyderabad's real estate market
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Trusted Service</h4>
              <p className="text-muted-foreground font-lora">
                100% transparent dealings with complete legal documentation support
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Market Leaders</h4>
              <p className="text-muted-foreground font-lora">
                500+ successful transactions and growing client base
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-hero rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Start Your Real Estate Journey?
          </h3>
          <p className="text-lg text-white/90 mb-8 font-lora max-w-2xl mx-auto">
            Get in touch with our experts today for personalized real estate solutions 
            tailored to your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="glass" size="xl">
              Schedule Consultation
            </Button>
            <Button variant="hero" size="xl">
              Call Now: +91 9876543210
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
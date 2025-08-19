import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Award, 
  Target, 
  Shield, 
  CheckCircle,
  Quote,
  Star,
  Phone
} from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      position: 'Founder & CEO',
      experience: '15+ Years',
      expertise: 'Real Estate Strategy & Investment'
    },
    {
      name: 'Priya Sharma',
      position: 'Head of Sales',
      experience: '12+ Years',
      expertise: 'Residential Properties'
    },
    {
      name: 'Amit Patel',
      position: 'Commercial Head',
      experience: '10+ Years',
      expertise: 'Commercial Real Estate'
    },
    {
      name: 'Sneha Reddy',
      position: 'Legal Advisor',
      experience: '8+ Years',
      expertise: 'Property Law & Documentation'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Complete transparency in all our dealings with no hidden costs or surprises.'
    },
    {
      icon: Target,
      title: 'Customer Focus',
      description: 'Your needs and satisfaction are at the center of everything we do.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in service delivery and client relationships.'
    },
    {
      icon: Users,
      title: 'Trust',
      description: 'Building long-term relationships based on trust and mutual respect.'
    }
  ];

  const achievements = [
    { number: '1000+', label: 'Happy Clients' },
    { number: '500+', label: 'Properties Sold' },
    { number: '15+', label: 'Years Experience' },
    { number: '50+', label: 'Ongoing Projects' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Maha Properties Hub
            </h1>
            <p className="text-xl text-white/90 font-lora leading-relaxed">
              Your trusted partner in Hyderabad's real estate market for over 15 years. 
              We help you find the perfect property with professional expertise and transparent service.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground font-lora text-lg leading-relaxed">
                <p>
                  Founded in 2009, Maha Properties Hub began as a small real estate consultancy 
                  with a simple mission: to help people find their dream homes in Hyderabad. 
                  Over the years, we've grown into one of the city's most trusted real estate partners.
                </p>
                <p>
                  Our journey started with just 3 team members and a handful of properties. 
                  Today, we have a team of 25+ professionals and have successfully facilitated 
                  over 500 property transactions across Hyderabad.
                </p>
                <p>
                  What sets us apart is our deep understanding of the local market, 
                  our commitment to transparency, and our focus on building long-term 
                  relationships with our clients.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="premium" size="lg">
                  <Phone className="w-4 h-4 mr-2" />
                  Get in Touch
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-card rounded-2xl p-8 shadow-elegant">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                        {achievement.number}
                      </div>
                      <div className="text-muted-foreground font-medium">
                        {achievement.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-lora">
              These values guide everything we do and define who we are as a company.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div 
                  key={index}
                  className="text-center group"
                >
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform shadow-primary">
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground font-lora">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-lora">
              Our experienced professionals are dedicated to providing you with 
              exceptional service and expert guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 shadow-card hover:shadow-elegant transition-all duration-300 text-center group"
              >
                <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-accent font-medium mb-2">{member.position}</p>
                <p className="text-sm text-muted-foreground mb-1">{member.experience}</p>
                <p className="text-sm text-muted-foreground font-lora">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Maha Properties Hub?
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto font-lora">
              Here's what makes us the preferred real estate partner in Hyderabad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">RERA Certified</h3>
                <p className="text-white/80 font-lora">
                  Fully registered and compliant with all regulatory requirements
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Local Expertise</h3>
                <p className="text-white/80 font-lora">
                  Deep knowledge of Hyderabad's neighborhoods and market trends
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">End-to-End Service</h3>
                <p className="text-white/80 font-lora">
                  Complete support from property search to final documentation
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Transparent Pricing</h3>
                <p className="text-white/80 font-lora">
                  No hidden fees or surprises - everything upfront and clear
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
                <p className="text-white/80 font-lora">
                  Round-the-clock assistance for all your queries and concerns
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Proven Track Record</h3>
                <p className="text-white/80 font-lora">
                  500+ successful transactions and thousands of satisfied clients
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Button variant="glass" size="xl">
              Start Your Property Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Client Testimonial */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Quote className="w-16 h-16 text-primary mx-auto mb-8" />
            <blockquote className="text-2xl md:text-3xl font-lora text-muted-foreground mb-8 leading-relaxed">
              "Maha Properties Hub made our home buying journey incredibly smooth. 
              Their team was professional, transparent, and always available to help. 
              We couldn't be happier with our new home!"
            </blockquote>
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-accent fill-accent" />
              ))}
            </div>
            <div className="font-semibold text-lg">Arjun & Kavitha Reddy</div>
            <div className="text-muted-foreground">Gachibowli, Hyderabad</div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
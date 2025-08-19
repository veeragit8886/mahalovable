import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Home, 
  Building, 
  Users, 
  Calendar,
  CheckCircle,
  ArrowRight,
  Star
} from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: '1',
      title: 'Maha Residency Phase 1',
      location: 'Gachibowli, Hyderabad',
      type: 'Residential',
      status: 'Completed',
      image: '/src/assets/property-1.jpg',
      price: '₹45L - ₹85L',
      units: '120 Units',
      completion: '2023',
      description: 'Premium residential apartments with modern amenities and excellent connectivity.',
      features: ['2 & 3 BHK Apartments', 'Swimming Pool', 'Gym & Spa', 'Children\'s Park', '24/7 Security', 'Power Backup'],
      highlights: ['RERA Approved', 'Vastu Compliant', 'Green Building', 'Prime Location']
    },
    {
      id: '2',
      title: 'Maha Commercial Hub',
      location: 'HITEC City, Hyderabad',
      type: 'Commercial',
      status: 'Under Construction',
      image: '/src/assets/property-2.jpg',
      price: '₹1.2Cr - ₹3.5Cr',
      units: '80 Units',
      completion: '2024',
      description: 'State-of-the-art commercial spaces designed for modern businesses.',
      features: ['Office Spaces', 'Retail Outlets', 'Food Court', 'Ample Parking', 'High-Speed Elevators', 'Central AC'],
      highlights: ['IT Hub Location', 'Metro Connectivity', 'Investment Grade', '100% Power Backup']
    },
    {
      id: '3',
      title: 'Maha Valley Plots',
      location: 'Shamshabad, Hyderabad',
      type: 'Plots',
      status: 'Ready to Move',
      image: '/src/assets/property-3.jpg',
      price: '₹25L - ₹65L',
      units: '200 Plots',
      completion: '2023',
      description: 'Premium residential plots with all modern infrastructure facilities.',
      features: ['HMDA Approved', 'Gated Community', 'Underground Utilities', '40ft Roads', 'Temple & Club', 'Landscaping'],
      highlights: ['Airport Proximity', 'Investment Friendly', 'Clear Titles', 'Loan Facility']
    }
  ];

  const statusColors = {
    'Completed': 'bg-green-100 text-green-800',
    'Under Construction': 'bg-yellow-100 text-yellow-800',
    'Ready to Move': 'bg-blue-100 text-blue-800'
  };

  const typeColors = {
    'Residential': 'bg-primary/10 text-primary',
    'Commercial': 'bg-secondary/10 text-secondary',
    'Plots': 'bg-accent/10 text-accent'
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="text-accent">Projects</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto font-lora mb-8">
            Discover our portfolio of exceptional real estate projects across Hyderabad. 
            From luxury residences to commercial spaces and premium plots.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="bg-white/20 text-white px-4 py-2">
              <Building className="w-4 h-4 mr-2" />
              500+ Units Delivered
            </Badge>
            <Badge className="bg-white/20 text-white px-4 py-2">
              <Users className="w-4 h-4 mr-2" />
              1000+ Happy Families
            </Badge>
            <Badge className="bg-white/20 text-white px-4 py-2">
              <Star className="w-4 h-4 mr-2" />
              15+ Years Experience
            </Badge>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-lora">
              Each of our projects is carefully planned and executed to deliver exceptional value and quality to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 transform hover:-translate-y-2 border border-border/50">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    <div className="flex flex-col gap-2">
                      <Badge className={statusColors[project.status as keyof typeof statusColors]}>
                        {project.status}
                      </Badge>
                      <Badge className={typeColors[project.type as keyof typeof typeColors]}>
                        {project.type}
                      </Badge>
                    </div>
                    <Badge className="bg-white/95 text-primary font-bold">
                      {project.price}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-muted-foreground mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{project.location}</span>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 font-lora">
                    {project.description}
                  </p>

                  {/* Project Stats */}
                  <div className="flex justify-between items-center mb-4 text-sm">
                    <div className="flex items-center text-muted-foreground">
                      <Home className="w-4 h-4 mr-1" />
                      <span>{project.units}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{project.completion}</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.highlights.slice(0, 2).map((highlight, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {highlight}
                        </Badge>
                      ))}
                      {project.highlights.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.highlights.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-card-foreground mb-2">Key Features:</h4>
                    <div className="space-y-1">
                      {project.features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center text-xs text-muted-foreground">
                          <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                      {project.features.length > 3 && (
                        <div className="text-xs text-accent">
                          +{project.features.length - 3} more features
                        </div>
                      )}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button variant="professional" className="w-full">
                    View Project Details
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Interested in Our Projects?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 font-lora">
              Get detailed information about our ongoing and upcoming projects. 
              Schedule a site visit or request a personalized consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="premium" size="xl">
                Schedule Site Visit
              </Button>
              <Button variant="professional" size="xl">
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
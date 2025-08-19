import PropertyCard from './PropertyCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';

const FeaturedProperties = () => {
  const properties = [
    {
      id: '1',
      title: 'Luxury Residential Apartments',
      location: 'Gachibowli, Hyderabad',
      price: '₹85 Lakhs',
      originalPrice: '₹95 Lakhs',
      image: property1,
      type: 'apartment' as const,
      bedrooms: 3,
      bathrooms: 2,
      area: '1,450 sq ft',
      parking: 2,
      featured: true,
      rating: 4.8,
      amenities: ['Swimming Pool', 'Gym', 'Security', 'Garden', 'Power Backup']
    },
    {
      id: '2',
      title: 'Premium Villa in Gated Community',
      location: 'Kondapur, Hyderabad',
      price: '₹2.5 Cr',
      image: property2,
      type: 'villa' as const,
      bedrooms: 4,
      bathrooms: 3,
      area: '2,800 sq ft',
      parking: 3,
      featured: true,
      rating: 4.9,
      amenities: ['Private Garden', 'Swimming Pool', 'Club House', 'Security']
    },
    {
      id: '3',
      title: 'Modern Commercial Space',
      location: 'HITEC City, Hyderabad',
      price: '₹1.2 Cr',
      image: property3,
      type: 'commercial' as const,
      area: '1,200 sq ft',
      parking: 4,
      rating: 4.6,
      amenities: ['Elevator', 'Power Backup', 'Reception', 'Parking']
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Featured Properties</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Premium Properties in{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Prime Locations
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-lora">
            Discover our handpicked selection of premium properties in Hyderabad's most sought-after locations. 
            Each property is carefully selected for its quality, location, and investment potential.
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {properties.map((property) => (
            <PropertyCard key={property.id} {...property} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button variant="premium" size="xl" className="group">
            View All Properties
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        {/* Stats Section */}
        <div className="mt-16 pt-12 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                500+
              </div>
              <div className="text-muted-foreground font-medium">Properties Available</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-secondary mb-2 group-hover:scale-110 transition-transform">
                50+
              </div>
              <div className="text-muted-foreground font-medium">Locations Covered</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <div className="text-muted-foreground font-medium">Client Satisfaction</div>
            </div>
            <div className="group">
              <div className="text-4xl md:text-5xl font-bold text-brand-light-green mb-2 group-hover:scale-110 transition-transform">
                24/7
              </div>
              <div className="text-muted-foreground font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin, Home, Building, TreePine } from 'lucide-react';
import heroImage from '@/assets/hero-hyderabad.jpg';

const HeroSection = () => {
  const [searchData, setSearchData] = useState({
    propertyType: '',
    location: '',
    budget: '',
    bedrooms: ''
  });

  const handleSearch = () => {
    // Handle search functionality
    console.log('Search data:', searchData);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Home className="w-24 h-24 text-white animate-float" />
      </div>
      <div className="absolute top-40 right-20 opacity-20" style={{ animationDelay: '1s' }}>
        <Building className="w-20 h-20 text-white animate-float" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-20" style={{ animationDelay: '2s' }}>
        <TreePine className="w-16 h-16 text-white animate-float" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Hero Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Dream Property in{' '}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Hyderabad
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-lora leading-relaxed">
            Discover premium residential and commercial properties with Maha Properties Hub. 
            Your trusted partner for buying, selling, and investing in Hyderabad's prime locations.
          </p>

          {/* Search Form */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 md:p-8 mb-8 shadow-elegant border border-white/20">
            <h3 className="text-2xl font-semibold text-white mb-6">Quick Property Search</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Select onValueChange={(value) => setSearchData({...searchData, propertyType: value})}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white placeholder:text-white/70">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="villa">Villa</SelectItem>
                  <SelectItem value="plot">Plot</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchData({...searchData, location: value})}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white placeholder:text-white/70">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gachibowli">Gachibowli</SelectItem>
                  <SelectItem value="hitec-city">HITEC City</SelectItem>
                  <SelectItem value="kondapur">Kondapur</SelectItem>
                  <SelectItem value="manikonda">Manikonda</SelectItem>
                  <SelectItem value="jubilee-hills">Jubilee Hills</SelectItem>
                  <SelectItem value="banjara-hills">Banjara Hills</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchData({...searchData, budget: value})}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white placeholder:text-white/70">
                  <SelectValue placeholder="Budget Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-50">Under ₹50 Lakhs</SelectItem>
                  <SelectItem value="50-1cr">₹50L - ₹1 Cr</SelectItem>
                  <SelectItem value="1-2cr">₹1 - ₹2 Cr</SelectItem>
                  <SelectItem value="above-2cr">Above ₹2 Cr</SelectItem>
                </SelectContent>
              </Select>

              <Select onValueChange={(value) => setSearchData({...searchData, bedrooms: value})}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white placeholder:text-white/70">
                  <SelectValue placeholder="Bedrooms" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 BHK</SelectItem>
                  <SelectItem value="2">2 BHK</SelectItem>
                  <SelectItem value="3">3 BHK</SelectItem>
                  <SelectItem value="4+">4+ BHK</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              onClick={handleSearch}
              variant="accent" 
              size="xl" 
              className="w-full md:w-auto px-12"
            >
              <Search className="w-5 h-5 mr-2" />
              Find Properties
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="min-w-[200px]">
              <MapPin className="w-5 h-5 mr-2" />
              Explore Properties
            </Button>
            <Button variant="glass" size="xl" className="min-w-[200px]">
              Schedule Site Visit
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-white/80">Properties Sold</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">15+</div>
              <div className="text-white/80">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">1000+</div>
              <div className="text-white/80">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">50+</div>
              <div className="text-white/80">Ongoing Projects</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
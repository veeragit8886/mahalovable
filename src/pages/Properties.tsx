import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  SlidersHorizontal,
  MapPin,
  Home
} from 'lucide-react';
import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';

const Properties = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    location: '',
    budget: '',
    bedrooms: ''
  });

  // Sample properties data (in real app, this would come from API)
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
    },
    // Add more properties as needed
    {
      id: '4',  
      title: 'Affordable Family Apartment',
      location: 'Kukatpally, Hyderabad',
      price: '₹45 Lakhs',
      image: property1,
      type: 'apartment' as const,
      bedrooms: 2,
      bathrooms: 2,
      area: '1,100 sq ft',
      parking: 1,
      rating: 4.4,
      amenities: ['Security', 'Garden', 'Power Backup', 'Children Play Area']
    },
    {
      id: '5',
      title: 'Spacious Independent Villa',
      location: 'Manikonda, Hyderabad',
      price: '₹1.8 Cr',
      image: property2,
      type: 'villa' as const,
      bedrooms: 5,
      bathrooms: 4,
      area: '3,200 sq ft',
      parking: 4,
      rating: 4.7,
      amenities: ['Private Garden', 'Terrace', 'Security', 'Covered Parking']
    },
    {
      id: '6',
      title: 'Prime Commercial Plot',
      location: 'Jubilee Hills, Hyderabad',
      price: '₹3.5 Cr',
      image: property3,
      type: 'plot' as const,
      area: '5,000 sq ft',
      rating: 4.5,
      amenities: ['Main Road Access', 'Clear Title', 'Development Ready']
    }
  ];

  const filteredProperties = properties.filter(property => {
    if (filters.search && !property.title.toLowerCase().includes(filters.search.toLowerCase()) && 
        !property.location.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    if (filters.type && filters.type !== 'all' && property.type !== filters.type) return false;
    if (filters.location && filters.location !== 'all' && !property.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.bedrooms && filters.bedrooms !== 'any' && property.bedrooms?.toString() !== filters.bedrooms) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-12 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Properties in Hyderabad
            </h1>
            <p className="text-xl text-white/90 mb-8 font-lora">
              Discover premium properties across Hyderabad's most sought-after locations
            </p>
            <div className="flex items-center justify-center gap-2 text-white/80">
              <Home className="w-5 h-5" />
              <span>{filteredProperties.length} Properties Available</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-card rounded-xl p-6 shadow-card sticky top-8">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold">Filters</h3>
              </div>

              <div className="space-y-6">
                {/* Search */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search properties..."
                      className="pl-10"
                      value={filters.search}
                      onChange={(e) => setFilters({...filters, search: e.target.value})}
                    />
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Property Type</label>
                  <Select onValueChange={(value) => setFilters({...filters, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="apartment">Apartment</SelectItem>
                      <SelectItem value="villa">Villa</SelectItem>
                      <SelectItem value="plot">Plot</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Select onValueChange={(value) => setFilters({...filters, location: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="gachibowli">Gachibowli</SelectItem>
                      <SelectItem value="hitec-city">HITEC City</SelectItem>
                      <SelectItem value="kondapur">Kondapur</SelectItem>
                      <SelectItem value="manikonda">Manikonda</SelectItem>
                      <SelectItem value="jubilee-hills">Jubilee Hills</SelectItem>
                      <SelectItem value="kukatpally">Kukatpally</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Budget Range</label>
                  <Select onValueChange={(value) => setFilters({...filters, budget: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Budgets" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Budgets</SelectItem>
                      <SelectItem value="under-50">Under ₹50 Lakhs</SelectItem>
                      <SelectItem value="50-1cr">₹50L - ₹1 Cr</SelectItem>
                      <SelectItem value="1-2cr">₹1 - ₹2 Cr</SelectItem>
                      <SelectItem value="above-2cr">Above ₹2 Cr</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Bedrooms</label>
                  <Select onValueChange={(value) => setFilters({...filters, bedrooms: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1 BHK</SelectItem>
                      <SelectItem value="2">2 BHK</SelectItem>
                      <SelectItem value="3">3 BHK</SelectItem>
                      <SelectItem value="4">4 BHK</SelectItem>
                      <SelectItem value="5">5+ BHK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Clear Filters */}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setFilters({search: '', type: '', location: '', budget: '', bedrooms: ''})}
                >
                  Clear All Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {filteredProperties.length} Properties Found
                </h2>
                <div className="flex flex-wrap gap-2">
                  {filters.type && (
                    <Badge variant="secondary" className="capitalize">
                      {filters.type}
                    </Badge>
                  )}
                  {filters.location && (
                    <Badge variant="secondary" className="capitalize">
                      <MapPin className="w-3 h-3 mr-1" />
                      {filters.location}
                    </Badge>
                  )}
                  {filters.bedrooms && (
                    <Badge variant="secondary">
                      {filters.bedrooms} BHK
                    </Badge>
                  )}
                </div>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-muted rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Properties Grid/List */}
            <div className={`${
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
                : 'space-y-6'
            }`}>
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>

            {/* No Results */}
            {filteredProperties.length === 0 && (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                  <Home className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Properties Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters to find more properties
                </p>
                <Button 
                  variant="premium"
                  onClick={() => setFilters({search: '', type: '', location: '', budget: '', bedrooms: ''})}
                >
                  Clear All Filters
                </Button>
              </div>
            )}

            {/* Load More */}
            {filteredProperties.length > 0 && (
              <div className="text-center mt-12">
                <Button variant="professional" size="lg">
                  Load More Properties
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Properties;
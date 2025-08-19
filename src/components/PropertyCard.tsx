import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Heart, 
  Share2, 
  Eye,
  Star,
  Phone
} from 'lucide-react';

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: string;
  originalPrice?: string;
  image: string;
  type: 'apartment' | 'villa' | 'plot' | 'commercial';
  bedrooms?: number;
  bathrooms?: number;
  area: string;
  parking?: number;
  featured?: boolean;
  rating?: number;
  amenities?: string[];
}

const PropertyCard = ({
  id,
  title,
  location,
  price,
  originalPrice,
  image,
  type,
  bedrooms,
  bathrooms,
  area,
  parking,
  featured = false,
  rating = 4.5,
  amenities = []
}: PropertyCardProps) => {
  const typeColors = {
    apartment: 'bg-primary text-primary-foreground',
    villa: 'bg-secondary text-secondary-foreground',
    plot: 'bg-brand-light-green text-white',
    commercial: 'bg-accent text-accent-foreground'
  };

  const typeLabels = {
    apartment: 'Apartment',
    villa: 'Villa',
    plot: 'Plot',
    commercial: 'Commercial'
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 transform hover:-translate-y-2 border border-border/50">
      {/* Image Container */}
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Top badges and actions */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="flex flex-col gap-2">
            {featured && (
              <Badge className="bg-accent text-accent-foreground font-semibold px-3 py-1">
                <Star className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            )}
            <Badge className={`font-semibold px-3 py-1 ${typeColors[type]}`}>
              {typeLabels[type]}
            </Badge>
          </div>
          
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
              <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
            </button>
            <button className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors">
              <Share2 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Price tag */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">{price}</span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">{originalPrice}</span>
              )}
            </div>
          </div>
        </div>

        {/* View button */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button size="sm" variant="hero">
            <Eye className="w-4 h-4 mr-1" />
            View
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-accent fill-accent' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-1">({rating})</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Location */}
        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          {bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span>{bedrooms}</span>
            </div>
          )}
          {bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{bathrooms}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4" />
            <span>{area}</span>
          </div>
          {parking && (
            <div className="flex items-center gap-1">
              <Car className="w-4 h-4" />
              <span>{parking}</span>
            </div>
          )}
        </div>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {amenities.slice(0, 3).map((amenity, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {amenity}
                </Badge>
              ))}
              {amenities.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{amenities.length - 3} more
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button variant="professional" size="sm" className="flex-1">
            View Details
          </Button>
          <Button variant="premium" size="sm">
            <Phone className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
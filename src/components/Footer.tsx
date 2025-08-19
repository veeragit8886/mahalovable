import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  Home,
  Building,
  Users,
  Shield
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const quickLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Properties', href: '/properties' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Contact', href: '/contact' },
    { name: 'Blog', href: '/blog' }
  ];

  const propertyTypes = [
    { name: 'Residential Apartments', href: '/properties?type=apartment' },
    { name: 'Luxury Villas', href: '/properties?type=villa' },
    { name: 'Commercial Spaces', href: '/properties?type=commercial' },
    { name: 'Plots & Land', href: '/properties?type=plot' },
    { name: 'Investment Properties', href: '/properties?investment=true' },
    { name: 'Rental Properties', href: '/properties?rental=true' }
  ];

  const locations = [
    'Gachibowli',
    'HITEC City',
    'Kondapur',
    'Manikonda',
    'Jubilee Hills',
    'Banjara Hills',
    'Madhapur',
    'Kukatpally'
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-primary-foreground/20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Stay Updated with Latest Properties
            </h3>
            <p className="text-primary-foreground/80 mb-8 font-lora">
              Subscribe to our newsletter and be the first to know about new properties, 
              market trends, and exclusive offers in Hyderabad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button variant="accent" size="lg" className="whitespace-nowrap">
                Subscribe Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="text-2xl lg:text-3xl font-bold">MAHA</div>
              <div className="ml-2 text-sm lg:text-base font-medium text-primary-foreground/80">
                PROPERTIES HUB
              </div>
            </div>
            
            <p className="text-primary-foreground/80 mb-6 font-lora leading-relaxed">
              Your trusted partner in Hyderabad's real estate market. We help you find the 
              perfect property for your needs with professional expertise and transparent service.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-medium">Head Office</div>
                  <div className="text-primary-foreground/80">
                    123 Business District, HITEC City<br />
                    Hyderabad, Telangana 500081
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-medium">+91 9876543210</div>
                  <div className="text-primary-foreground/80">Sales & Support</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-medium">info@mahapropertieshub.com</div>
                  <div className="text-primary-foreground/80">General Inquiries</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <div className="text-sm">
                  <div className="font-medium">Mon - Sat: 9:00 AM - 7:00 PM</div>
                  <div className="text-primary-foreground/80">Sunday: 10:00 AM - 5:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Media */}
            <div className="mt-8">
              <h5 className="font-medium mb-4">Follow Us</h5>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Facebook className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Instagram className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Twitter className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Linkedin className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors">
                  <Youtube className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Property Types</h4>
            <ul className="space-y-3">
              {propertyTypes.map((type, index) => (
                <li key={index}>
                  <Link 
                    to={type.href}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {type.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Locations */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Popular Locations</h4>
            <ul className="space-y-3">
              {locations.map((location, index) => (
                <li key={index}>
                  <Link 
                    to={`/properties?location=${location.toLowerCase().replace(' ', '-')}`}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {location}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Trust Indicators */}
            <div className="mt-8 pt-6 border-t border-primary-foreground/20">
              <h5 className="font-medium mb-4">Why Trust Us</h5>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                  <Shield className="w-4 h-4 text-accent" />
                  <span>RERA Registered</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                  <Users className="w-4 h-4 text-accent" />
                  <span>1000+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                  <Building className="w-4 h-4 text-accent" />
                  <span>500+ Properties Sold</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
                  <Home className="w-4 h-4 text-accent" />
                  <span>15+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/80">
              © 2024 Maha Properties Hub. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-conditions" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/disclaimer" className="text-primary-foreground/80 hover:text-accent transition-colors">
                Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
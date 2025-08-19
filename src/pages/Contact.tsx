import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Building,
  Users,
  Star
} from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Office',
      details: ['123 Business District', 'HITEC City, Hyderabad', 'Telangana 500081'],
      color: 'text-primary'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+91 9876543210', '+91 9876543211', 'Mon-Sat: 9AM-7PM'],
      color: 'text-secondary'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@mahapropertieshub.com', 'sales@mahapropertieshub.com', 'Quick Response Guaranteed'],
      color: 'text-accent'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Saturday: 9:00 AM - 7:00 PM', 'Sunday: 10:00 AM - 5:00 PM', 'Emergency: 24/7'],
      color: 'text-brand-light-green'
    }
  ];

  const stats = [
    { icon: Building, number: '500+', label: 'Properties Sold' },
    { icon: Users, number: '1000+', label: 'Happy Clients' },
    { icon: Star, number: '4.9', label: 'Customer Rating' },
    { icon: MessageCircle, number: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Get In <span className="text-accent">Touch</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto font-lora mb-8">
            Ready to start your real estate journey? Our expert team is here to help you 
            find the perfect property or provide professional consultation.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-white">{stat.number}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-card border-border/50">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Send Us a Message</CardTitle>
                  <p className="text-muted-foreground font-lora">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" placeholder="Enter your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" placeholder="Enter your last name" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input id="email" type="email" placeholder="your@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="+91 9876543210" />
                    </div>
                  </div>

                  {/* Inquiry Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">Inquiry Type *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="buying">Property Buying</SelectItem>
                          <SelectItem value="selling">Property Selling</SelectItem>
                          <SelectItem value="investment">Investment Advisory</SelectItem>
                          <SelectItem value="valuation">Property Valuation</SelectItem>
                          <SelectItem value="management">Property Management</SelectItem>
                          <SelectItem value="legal">Legal & Documentation</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget Range</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-25">Under ₹25 Lakhs</SelectItem>
                          <SelectItem value="25-50">₹25 - ₹50 Lakhs</SelectItem>
                          <SelectItem value="50-1cr">₹50 Lakhs - ₹1 Crore</SelectItem>
                          <SelectItem value="1-2cr">₹1 - ₹2 Crores</SelectItem>
                          <SelectItem value="above-2cr">Above ₹2 Crores</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Preferred Location</Label>
                    <Input id="location" placeholder="e.g., Gachibowli, HITEC City, Jubilee Hills" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message *</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us about your requirements, questions, or how we can help you..."
                      className="min-h-[120px]"
                    />
                  </div>

                  <Button variant="premium" size="lg" className="w-full">
                    Send Message
                    <MessageCircle className="w-4 h-4 ml-2" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="shadow-card border-border/50 hover:shadow-elegant transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0`}>
                        <info.icon className={`w-6 h-6 ${info.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-2">{info.title}</h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-sm text-muted-foreground mb-1 font-lora">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Quick Contact */}
              <Card className="shadow-card border-border/50 bg-gradient-primary text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="font-bold text-lg mb-2">Need Immediate Assistance?</h3>
                  <p className="text-white/90 text-sm mb-4 font-lora">
                    Call us now for urgent property inquiries or emergency support.
                  </p>
                  <Button variant="hero" size="lg" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now: +91 9876543210
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Visit Our Office
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-lora">
              Located in the heart of HITEC City, our office is easily accessible 
              and equipped with all modern facilities for client consultations.
            </p>
          </div>
          
          {/* Placeholder for Map */}
          <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50">
            <div className="h-96 bg-gradient-subtle flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-card-foreground mb-2">Interactive Map</h4>
                <p className="text-muted-foreground font-lora">
                  Google Maps integration would be embedded here<br />
                  showing our exact office location
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
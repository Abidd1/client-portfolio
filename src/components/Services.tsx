import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Palette, Search, Megaphone, DollarSign, Layout, TrendingUp, MessageCircle, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Professional design services for all your creative needs",
    items: [
      "Creative Flyers, Posters & Brochures",
      "Business Cards & Brand Identity",
      "Social Media Post & Banner Design",
      "Professional Layouts (Photoshop, Illustrator, InDesign)"
    ],
  },
  {
    icon: Search,
    title: "SEO Services",
    description: "Boost your website's visibility and ranking",
    items: [
      "On-page & Off-page SEO Setup",
      "Keyword Research & Optimization",
      "Website Ranking Improvement",
      "SEO Reports and Analytics"
    ],
  },
  {
    icon: Facebook,
    title: "Facebook & Instagram Ads",
    description: "Engage your audience on Meta platforms",
    items: [
      "Facebook Feed & Story Ads",
      "Instagram Feed & Story Ads",
      "Audience Targeting & Retargeting",
      "Ad Copywriting and Visual Design"
    ],
  },
  {
    icon: Linkedin,
    title: "LinkedIn Advertising",
    description: "B2B marketing and professional networking",
    items: [
      "LinkedIn Ads Campaign Management",
      "Professional Content Strategy",
      "Lead Generation Campaigns",
      "Business Audience Targeting"
    ],
  },
  {
    icon: Search,
    title: "Google Ads & SEO",
    description: "Dominate search engine results",
    items: [
      "Google PPC Campaigns",
      "On-page & Off-page SEO",
      "Keyword Research & Optimization",
      "Conversion Tracking & Analytics"
    ],
  },
  {
    icon: Youtube,
    title: "YouTube Advertising",
    description: "Video marketing for maximum reach",
    items: [
      "YouTube Video Ads Creation",
      "Ad Performance Tracking",
      "Channel Management",
      "Video Content Optimization"
    ],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Comprehensive online marketing solutions",
    items: [
      "Complete Brand Promotion Strategy",
      "Marketing Campaign Planning",
      "Online Visibility & Lead Generation",
      "Cross-platform Integration"
    ],
  },
  {
    icon: Layout,
    title: "Content Creation",
    description: "Engaging content for your audience",
    items: [
      "Ad Copywriting for Social Media",
      "Visual Design for Ads",
      "Story Ads & Profile Promotions",
      "Content Strategy Development"
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Services Offered
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
            >
              <CardHeader>
                <div className="w-14 h-14 bg-gradient-accent rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.items.map((item, i) => (
                    <li key={i} className="text-sm text-foreground/70 flex items-start">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className="w-full bg-gradient-accent hover:opacity-90 shadow-glow group"
                  asChild
                >
                  <a 
                    href={`https://wa.me/923287181804?text=Hi%20Awais!%20I'm%20interested%20in%20your%20${encodeURIComponent(service.title)}%20services.`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Get Started on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

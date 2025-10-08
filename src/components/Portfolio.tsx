import { Card } from "@/components/ui/card";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

const portfolioItems = [
  {
    image: portfolio1,
    title: "Creative Design Workspace",
    category: "Graphic Design",
  },
  {
    image: portfolio2,
    title: "Social Media Marketing",
    category: "Digital Marketing",
  },
  {
    image: portfolio3,
    title: "Brand Identity Design",
    category: "Graphic Design",
  },
  {
    image: portfolio4,
    title: "Google Ads Campaign",
    category: "PPC Advertising",
  },
  {
    image: portfolio5,
    title: "SEO Analytics",
    category: "Search Engine Optimization",
  },
  {
    image: portfolio6,
    title: "Social Media Content",
    category: "Content Creation",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Portfolio
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {portfolioItems.map((item, index) => (
            <Card 
              key={index}
              className="overflow-hidden group hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <p className="text-sm text-primary font-semibold mb-1">{item.category}</p>
                    <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

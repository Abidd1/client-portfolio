import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";
import client1 from "@/assets/client-1.jpg";
import client2 from "@/assets/client-2.jpg";
import client3 from "@/assets/client-3.jpg";
import client4 from "@/assets/client-4.jpg";
import client5 from "@/assets/client-5.jpg";
import client6 from "@/assets/client-6.jpg";
import client7 from "@/assets/client-7.jpg";
import client8 from "@/assets/client-8.jpg";
import client9 from "@/assets/client-9.jpg";

const testimonials = [
  {
    text: "Awais completed our design project beautifully and professionally. His work shows creativity and precision. We are truly satisfied with his performance.",
    author: "Akthar Rasool",
    role: "CEO Arooj tourisum company",
    image: client1,
  },
  {
    text: "I hired Awais for social media and design work for my tourism company in Dubai. His ads and visuals helped increase our brand visibility. Excellent work!",
    author: "Afaq Khan ",
    role: "Tourism Company Owner, Dubai",
    image: client2,
  },
  {
    text: "Awais designed marketing materials for our pharma projects, and they were professional and on point. He delivers everything on time with great quality.",
    author: "Tajamal Abbas",
    role: "CEO, Rasco Pharma Company",
    image: client3,
  },
  {
    text: "Awais created ads for our Dhow Cruise tourism company in Dubai. The designs were eye-catching and brought in great customer response. Wonderful experience!",
    author: "Hafeez Ullah",
    role: "Dhow Cruise Company Owner, Dubai",
    image: client4,
  },
  {
    text: "Working with Awais is always a great experience. He understands the project well and delivers creative, high-quality work on time. Highly appreciated!",
    author: "Massab Raza",
    role: "Client",
    image: client5,
  },
  {
    text: "I'm an MBBS skin specialist, and Awais handled the branding and social media designs for my clinic. Every design was professional, elegant, and perfectly aligned with my brand.",
    author: "Dr. Aleeba Ali",
    role: "MBBS Skin Specialist",
    image: client6,
  },
  {
    text: "Awais managed my business marketing and ad designs perfectly. His ideas are unique, effective, and show real professionalism. Highly recommended!",
    author: "Usman Shafqat",
    role: "Business Owner",
    image: client7,
  },
  {
    text: "The designs Awais created gave my social media pages a fresh, modern look. His creativity and attention to detail truly make him stand out.",
    author: "Kizna Malik",
    role: "Social Media Manager",
    image: client8,
  },
  {
    text: "The designs Awais created gave my social media pages a fresh, modern look. His creativity and attention to detail truly make him stand out.",
    author: "Arooj Khan Advocate",
    role: "Advocate",
    image: client9,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Client Testimonials
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover:shadow-card transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <Quote className="w-10 h-10 text-primary/20 mb-4" />
                <p className="text-foreground/80 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="pt-4 border-t border-border flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.author} />
                    <AvatarFallback>{testimonial.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

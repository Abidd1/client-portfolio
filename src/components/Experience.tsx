import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Graphic Designer",
    duration: "4 Years",
    description: "Experienced in creative design, branding, print media, and social media content creation using Adobe Photoshop, Illustrator, and InDesign.",
  },
  {
    role: "Social Media Marketing",
    duration: "2 Years",
    description: "Skilled in managing social media pages, creating engaging posts, and running paid ad campaigns for brand growth.",
  },
  {
    role: "Google Ads Specialist",
    duration: "2 Years",
    description: "Hands-on experience in creating and optimizing ad campaigns to increase reach, clicks, and conversions.",
  },
  {
    role: "SEO Specialist",
    duration: "2 Years",
    description: "Knowledge of on-page and off-page optimization techniques to improve website visibility and ranking.",
  },
  {
    role: "Digital Marketing",
    duration: "2 Years",
    description: "Expertise in planning and executing online marketing strategies to build brand awareness and drive results.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Professional Experience
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <Card 
              key={index}
              className="hover:shadow-card transition-all duration-300 hover:-translate-x-2"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">{exp.duration}</span>
                      </div>
                    </div>
                    <p className="text-foreground/70">{exp.description}</p>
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

export default Experience;

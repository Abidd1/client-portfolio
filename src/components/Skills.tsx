import { Card, CardContent } from "@/components/ui/card";
import { Palette, Search, Target, TrendingUp, Megaphone, BarChart } from "lucide-react";

const skills = [
  {
    icon: Palette,
    title: "Adobe Creative Suite",
    items: ["Photoshop - Expert", "Illustrator - Skilled", "InDesign - Proficient"],
  },
  {
    icon: Search,
    title: "SEO Optimization",
    items: ["On-page & Off-page", "Keyword Research", "Performance Analysis"],
  },
  {
    icon: Target,
    title: "Google Ads",
    items: ["PPC Campaigns", "Conversion Tracking", "Budget Management"],
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    items: ["Content Strategy", "Engagement Growth", "Ad Campaigns"],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    items: ["Brand Strategy", "Online Promotion", "Campaign Planning"],
  },
  {
    icon: BarChart,
    title: "Analytics & Reporting",
    items: ["Performance Metrics", "ROI Tracking", "Data-Driven Insights"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Skills & Expertise
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <Card 
              key={index}
              className="hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-muted-foreground flex items-center">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { Card } from "@/components/ui/card";
import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-primary mx-auto mb-12 rounded-full" />

          <div className="grid md:grid-cols-[300px,1fr] gap-8 items-start">
            {/* Profile Photo */}
            <div className="mx-auto md:mx-0 animate-fade-in">
              {/* CHANGE: Added 'mt-4' to move the image wrapper down by 1rem (16px) */}
              <div className="relative w-64 h-64 md:w-full md:h-auto aspect-square rounded-2xl overflow-hidden shadow-glow mt-4">
                <img
                  src={profilePhoto}
                  alt="Muhammad Awais Raza - Graphic Designer & Digital Marketer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* About Content */}
            <Card className="p-8 md:p-12 shadow-card animate-slide-up">
              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                Hello! I'm{" "}
                <span className="font-semibold text-primary">
                  Muhammad Awais Raza
                </span>
                , a passionate and creative Graphic Designer & Digital Marketer
                with over 4 years of experience in the design industry and 2
                years of expertise in digital marketing fields like SEO, Google
                Ads, and Social Media Marketing.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed mb-6">
                I specialize in creating modern, eye-catching designs that help
                brands stand out — from professional flyers and posters to
                complete brand identities. Along with design, I help businesses
                grow online through smart marketing strategies, including
                Facebook & Instagram ads, Google PPC campaigns, and website SEO
                optimization.
              </p>

              <p className="text-lg text-foreground/80 leading-relaxed">
                My goal is to deliver high-quality work that not only looks
                great but also drives real results. I believe in creativity,
                consistency, and client satisfaction in every project I take on.
              </p>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-xl font-semibold text-primary text-center">
                  Let's work together to upskill your brand!
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { Button } from "@/components/ui/button";
import { Sparkles, Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import whatsappQR from "@/assets/whatsapp-qr.png";

const Footer = () => {
  return (
    <footer className="bg-foreground/5 border-t border-border overflow-hidden">
      {/* Animated Banner */}
      <div className="bg-gradient-hero py-4 relative overflow-hidden">
        <div className="animate-marquee whitespace-nowrap inline-block">
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
           
             Ready to Transform Your Brand?
          </span>
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
            
             Hire Me Now for Creative Excellence!
          </span>
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
           
             Let's Build Something Amazing Together!
          </span>
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
            
             Professional Design & Marketing Services Available!
          </span>
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
           
             Ready to Transform Your Brand?
          </span>
          <span className="text-white font-semibold text-lg mx-8 inline-flex items-center">
         
             Hire Me Now for Creative Excellence!
          </span>
        </div>
      </div>
      
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 items-center max-w-6xl mx-auto">
            
            {/* QR Code Section */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Quick Connect
              </h3>
              <div className="bg-white p-4 rounded-2xl shadow-glow mb-4 hover:scale-105 transition-transform">
                <img 
                  src={whatsappQR} 
                  alt="WhatsApp QR Code" 
                  className="w-48 h-48 object-contain"
                />
              </div>
              <p className="text-sm text-muted-foreground">Scan to chat on WhatsApp</p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Get In Touch
              </h3>
              <div className="space-y-3 mb-6">
                <a 
                  href="tel:+923287181804"
                  className="flex items-center justify-center gap-2 text-foreground/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>+92 328 7181804</span>
                </a>
                <a 
                  href="mailto:awaisrazabajwa1272@gmail.com"
                  className="flex items-center justify-center gap-2 text-foreground/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>awaisrazabajwa1272@gmail.com</span>
                </a>
              </div>
              
              <Button 
                size="lg"
                className="bg-gradient-primary hover:opacity-90 shadow-glow"
                asChild
              >
                <a 
                  href="https://wa.me/923287181804?text=Hi%20Awais!%20I'd%20like%20to%20discuss%20a%20project%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 Hire Me on WhatsApp
                </a>
              </Button>
            </div>

            {/* Social Media */}
            <div className="flex flex-col items-center text-center">
              <h3 className="text-xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                Follow Me
              </h3>
              <div className="flex gap-4 mb-6">
                <a 
                  href="https://www.facebook.com/share/1ELAY2TRg8/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-glow"
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-glow"
                >
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/awais-raza-3a30b5359?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-glow"
                >
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Connect with me on social media for updates and creative inspiration
              </p>
            </div>
          </div>

          <div className="text-center mt-12 pt-8 border-t border-border">
            <p className="text-foreground/60 mb-2">
              © {new Date().getFullYear()} Muhammad Awais Raza. All rights reserved.
            </p>
            <p className="text-sm text-foreground/50">
              Graphic Designer & Digital Marketer
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

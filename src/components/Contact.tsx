import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <div className="h-1 w-24 bg-gradient-primary mx-auto mb-16 rounded-full" />
        
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-glow">
            <CardContent className="p-8 md:p-12">
              <div className="text-center mb-10">
                <p className="text-lg text-foreground/80 mb-6">
                  Ready to elevate your brand? Let's discuss your project and bring your vision to life!
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <a 
                  href="mailto:awaisrazabajwa1272@gmail.com"
                  className="flex flex-col items-center p-6 rounded-lg bg-muted/50 hover:bg-gradient-primary hover:text-white transition-all duration-300 group"
                >
                  <Mail className="w-8 h-8 mb-3 text-primary group-hover:text-white" />
                  <span className="font-semibold mb-1">Email</span>
                  <span className="text-sm text-center break-all">awaisrazabajwa1272@gmail.com</span>
                </a>
                
                <a 
                  href="tel:+923287181804"
                  className="flex flex-col items-center p-6 rounded-lg bg-muted/50 hover:bg-gradient-primary hover:text-white transition-all duration-300 group"
                >
                  <Phone className="w-8 h-8 mb-3 text-primary group-hover:text-white" />
                  <span className="font-semibold mb-1">Phone</span>
                  <span className="text-sm">+92 328 7181804</span>
                </a>
                
                <a 
                  href="https://wa.me/923287181804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-6 rounded-lg bg-muted/50 hover:bg-gradient-primary hover:text-white transition-all duration-300 group"
                >
                  <MessageCircle className="w-8 h-8 mb-3 text-primary group-hover:text-white" />
                  <span className="font-semibold mb-1">WhatsApp</span>
                  <span className="text-sm">Chat with me</span>
                </a>
              </div>
              
              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-gradient-primary hover:opacity-90 text-white shadow-glow"
                  asChild
                >
                  <a href="mailto:awaisrazabajwa1272@gmail.com">
                    Start a Project
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;

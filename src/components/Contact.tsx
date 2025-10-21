import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-card/30" id="contact">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold mb-6 animate-fade-in">
          Let's <span className="text-gradient">Connect</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-12 animate-fade-in">
          I'm always open to discussing new opportunities, projects, or just having a chat about technology.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          <a
            href="mailto:kunjeervishnu6@gmail.com"
            className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 animate-slide-up"
          >
            <Mail className="h-5 w-5 text-primary" />
            <span>kunjeervishnu6@gmail.com</span>
          </a>
          
          <a
            href="https://www.google.com/maps/place/Indore,+Madhya+Pradesh/"
            className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 animate-slide-up"
            style={{ animationDelay: "100ms" }}
          >
            <MapPin className="h-5 w-5 text-primary" />
            <span>Indore, India</span>
          </a>
        </div>

        <div className="flex gap-4 justify-center animate-fade-in">
          <Button variant="outline" size="lg" asChild>
            <a href="https://github.com/Vishnukunjeer" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="https://www.linkedin.com/in/vishnu-kunjir/" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;

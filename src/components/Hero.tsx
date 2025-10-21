import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import developerPortrait from "@/assets/developer-portrait.jpg";
import chat from "@/assets/chat.png";
import Hero3D from "./Hero3D";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* 3D Background */}
      <Hero3D />
      
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 animate-pulse pointer-events-none" style={{ animationDuration: "8s" }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          {/* Profile Image */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-300"></div>
              <img 
                src={chat} 
                alt="chat" 
                className="relative rounded-full w-48 h-48 object-cover border-4 border-background shadow-2xl"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <span className="text-gradient">Vishnu Kunjir</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Software Development Engineer | Building innovative solutions
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fresh graduate passionate about creating impactful web applications using modern technologies.
            Specialized in full-stack development with a focus on user experience.
          </p>
          
          <div className="flex gap-4 justify-center pt-4">
            <Button onClick={scrollToProjects} size="lg" className="bg-primary hover:bg-primary/90">
              View My Work
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>

          <div className="pt-12 animate-float">
            <ArrowDown className="mx-auto h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

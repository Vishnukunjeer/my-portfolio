import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const projects = [
  {
    title: "quickCart E-commerce Platform",
    description: "Full-stack e-commerce application with user authentication, product management, and payment integration.",
    tech: ["Next js", "Node.js", "MongoDB", "Razorpay"],
    github: "https://github.com/Vishnukunjeer/QuickCart",
    demo: "https://quick-cart-ecommerce-kappa.vercel.app/",
    isAcademic: false,
  },
  {
    title: "Chat-application",
    description: "Real-time collaborative task management tool with drag-and-drop functionality and team features.",
    tech: ["React", "Mongo DB", "Tailwind CSS", "Socket.io", "Express"],
    github: "https://github.com/Vishnukunjeer/chat-application",
    demo: "https://chat-application-48h8.onrender.com/login",
    isAcademic: false,
  },
  {
    title: "Doctor Appointment Booking System",
    description: "Web application for booking doctor appointments with calendar integration and email notifications.",
    tech: ["React", "Node.js", "Mongo DB","Express" ,"FullCalendar",],
    github: "https://github.com/Vishnukunjeer/doctor-booking-website",
    demo: "https://docotr-booking-application.onrender.com/",
    isAcademic: false,
  },
  {
    title: "Movie-App",
    description: "Movie discovery app with search, filtering, and detailed movie information using external APIs.",
    tech: ["React-Native", "TMDB API", "Tailwind CSS", "Expo"],
    github: "https://github.com/Vishnukunjeer/movie-app-native",
    demo: "#",
    isAcademic: false,
  },
  {
    title: "News Aggregator",
    description: "News aggregation app fetching articles from multiple sources with categorization and search features.",
    tech: ["JavaScript", "HTML", "CSS", "News API"],
    isAcademic: true,
  },
];

const Projects = () => {
  return (
    <section className="py-20 px-4 bg-card/30" id="projects">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {projects.map((project, index) => (
              <CarouselItem key={project.title} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card
                    className="group hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 animate-slide-up bg-card/50 backdrop-blur h-full"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {project.title}
                        </CardTitle>
                        {project.isAcademic && (
                          <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                            Academic
                          </span>
                        )}
                      </div>
                      <CardDescription className="mt-2">{project.description}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter className="gap-2">
                      <Button variant="outline" size="sm" asChild className="flex-1">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Code
                        </a>
                      </Button>
                      <Button size="sm" asChild className="flex-1 bg-primary hover:bg-primary/90">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Demo
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

export default Projects;

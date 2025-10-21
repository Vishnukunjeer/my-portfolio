import { Award, ExternalLink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import infosysCertificate from "@/assets/infosys.jpg";
import delloite from "@/assets/delloite.jpg";
import udemy from "@/assets/udemy.pdf";


const certificates = [
  {
    title: "Full-Stack Web Development Bootcamp",
    issuer: "Udemy",
    date: "2025",
    link: udemy,
  },
  {
    title: "Angular - The Complete Guide",
    issuer: "Infosys",
    date: "2025",
    link: infosysCertificate,
  },
  {
    title: "Cyber Job Simulation",
    issuer: "Delloite",
    date: "2025",
    link: delloite,
  },

];

const Certificates = () => {
  return (
    <section className="py-20 px-4" id="certificates">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
          Certifications & <span className="text-gradient">Achievements</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <Card
              key={cert.title}
              className="group hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 animate-slide-up bg-card/50 backdrop-blur"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg group-hover:text-accent transition-colors">
                      {cert.title}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {cert.issuer} • {cert.date}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <Button variant="ghost" size="sm" asChild className="w-full">
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    View Certificate
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;

import { Code2, Database, Layout, Server } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: Layout,
    items: ["JavaScript", "TypeScript", "Tailwind CSS", "Next.js"," React" ],
  },
  {
    category: "Backend",
    icon: Server,
    items: ["Node.js", "Express", "REST APIs", "Authentication","Django"],
  },
  {
    category: "Database",
    icon: Database,
    items: ["MySQL", "MongoDB", "PostreSQL"],
  },
  {
    category: "Tools",
    icon: Code2,
    items: ["Git", "Docker", "VS Code", "Postman","AWS"],
  },
];

const Skills = () => {
  return (
    <section className="py-20 px-4" id="skills">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12 animate-fade-in">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.category}
              className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <skill.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{skill.category}</h3>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-muted-foreground flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

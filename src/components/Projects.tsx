import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Proctor Watch",
      description: "ML-Driven system for preserving online examination integrity while minimizing false positives using behavioral biometrics.",
      tags: ["React", "Python", "TensorFlow"],
      link: "#",
      github: "#",
    },
    {
      title: "CryptoVault",
      description: "Secure cryptocurrency wallet with multi-signature authentication.",
      tags: ["TypeScript", "Blockchain", "Node.js"],
      link: "#",
      github: "#",
    },
    {
      title: "TL Landing Page",
      description: "A simple landing page for an investment properties company.",
      tags: ["WebAudio", "React", "Canvas"],
      link: "#",
      github: "#",
    },
  ];

  return (
    <section id="work" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm uppercase tracking-[0.2em] mb-4">
            // selected_work
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">
            Recent <span className="text-primary text-glow">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative bg-card border border-primary/10 hover:border-primary/50 transition-all duration-500 hover:box-glow"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Project number */}
              <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-primary-foreground flex items-center justify-center text-xs font-mono font-bold">
                {String(index + 1).padStart(2, '0')}
              </div>
              
              <div className="p-6">
                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono text-primary/70 border border-primary/30 px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4">
                  <a
                    href={project.link}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View project"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a
                    href={project.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="View source code"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
              
              {/* Hover line effect */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

const About = () => {
  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "UI/UX",
    "WebGL",
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-primary font-mono text-sm uppercase tracking-[0.2em] mb-4">
              // about_me
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              I build things
              <br />
              <span className="text-primary text-glow">for the web</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              A developer focused on creating clean, efficient, and 
              user-centric digital experiences. I believe in the power of 
              minimalist design and robust code.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open source, or diving deep into cybersecurity.
            </p>
          </div>
          
          <div className="relative">
            <div className="border border-primary/30 p-8 relative">
              <div className="absolute -top-3 left-4 bg-background px-2 text-primary text-xs font-mono">
                skills.tsx
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <span className="text-primary opacity-50 group-hover:opacity-100 transition-opacity">
                      &gt;
                    </span>
                    <span className="font-mono text-sm">{skill}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-primary/20">
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-mono">
                  <span className="text-primary">5+</span> years experience
                  
                  
                </div>
              </div>
            </div>
            
            {/* Corner decorations */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-primary" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-primary" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-primary" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-primary" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

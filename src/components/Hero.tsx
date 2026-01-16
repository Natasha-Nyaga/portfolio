import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

const Hero = () => {
  const fullText = "Hi, I'm ";
  const name = "Wacuka Nyaga";
  const [displayedText, setDisplayedText] = useState("");
  const [displayedName, setDisplayedName] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const totalLength = fullText.length + name.length;

    const typeInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex + 1));
      } else if (currentIndex < totalLength) {
        setDisplayedName(name.slice(0, currentIndex - fullText.length + 1));
      } else {
        clearInterval(typeInterval);
      }
      currentIndex++;
    }, 100);

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);

    return () => {
      clearInterval(typeInterval);
      clearInterval(cursorInterval);
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        <div className="absolute left-0 right-0 h-px bg-primary animate-scan-line" />
      </div>
      
      {/* Grid background */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <p className="text-primary font-mono text-sm uppercase tracking-[0.3em] mb-4 opacity-0 animate-fade-in">
          &gt; initializing...
        </p>
        
        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 opacity-0 animate-fade-in [animation-delay:200ms]">
          <span className="text-foreground">{displayedText}</span>
          <span className="text-primary text-glow animate-pulse-glow">{displayedName}</span>
          <span className={`text-primary ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</span>
        </h1>
        
        <p className="text-muted-foreground max-w-xl mx-auto mb-10 text-lg opacity-0 animate-fade-in [animation-delay:400ms]">
          Building digital experiences at the intersection of design and code. 
          Crafting the future, one pixel at a time.
        </p>
        
        <div className="flex items-center justify-center gap-4 opacity-0 animate-fade-in [animation-delay:600ms]">
          <Button 
            variant="cyber" 
            size="lg"
            onClick={() => window.open('/resume.pdf', '_blank')}
          >
            View Resume
          </Button>
          <Button variant="ghost" size="lg">
            Get in Touch
          </Button>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

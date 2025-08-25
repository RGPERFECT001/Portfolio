import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullName = 'Rhythm Gupta';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullName.length) {
        setDisplayText(fullName.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById('about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative neural-bg overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20"></div>
      
      {/* Floating AI Elements */}
      <div className="absolute top-20 left-20 w-20 h-20 border border-primary/30 rounded-full float glow-primary opacity-50"></div>
      <div className="absolute top-40 right-32 w-16 h-16 border border-accent/30 rounded-lg float glow-electric opacity-40" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-32 left-32 w-24 h-24 border border-secondary/30 rounded-full float glow-purple opacity-30" style={{ animationDelay: '4s' }}></div>

      <div className="text-center z-10 px-6">
        {/* Main Name Display */}
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-orbitron font-black mb-4">
            <span className="text-neural text-glow">
              {displayText}
              <span className="animate-pulse">|</span>
            </span>
          </h1>
          <div className="neural-lines w-48 mx-auto mb-6"></div>
        </div>

        {/* Subtitle */}
        <div className="mb-12">
          <p className="text-xl md:text-2xl text-muted-foreground font-inter font-light mb-4">
            AI Developer & Digital Innovator
          </p>
          <p className="text-lg text-electric max-w-2xl mx-auto leading-relaxed">
            Crafting intelligent solutions at the intersection of artificial intelligence and human experience
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 glow-primary"
          >
            View Projects
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold px-8 py-3 glow-electric"
          >
            Get In Touch
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-8 mb-16">
          <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2 glow-primary hover:scale-110 transform duration-200">
            <Github size={24} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-accent transition-colors p-2 glow-electric hover:scale-110 transform duration-200">
            <Linkedin size={24} />
          </a>
          <a href="#" className="text-muted-foreground hover:text-secondary transition-colors p-2 glow-purple hover:scale-110 transform duration-200">
            <Mail size={24} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToNextSection}
          className="animate-bounce text-accent hover:text-primary transition-colors"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
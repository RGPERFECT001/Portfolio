import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <div id="home">
          <HeroSection />
        </div>
        <AboutSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="mb-6">
            <h3 className="font-orbitron font-bold text-2xl mb-2">
              <span className="text-neural">Rhythm Gupta</span>
            </h3>
            <p className="text-muted-foreground">
              AI Developer & Digital Innovator
            </p>
          </div>
          <div className="neural-lines w-24 mx-auto mb-6"></div>
          <p className="text-sm text-muted-foreground">
            © 2024 Rhythm Gupta. Crafted with passion for AI and innovation.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

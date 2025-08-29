import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-gradient text-primary-foreground py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-hero-title">
              NVCH
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90" data-testid="text-hero-description">
              Elite competitive volleyball training and competition for athletes of all levels. 
              Join our championship-winning tradition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="bg-accent text-accent-foreground px-8 py-3 text-lg font-semibold hover:bg-accent/90"
                data-testid="button-join-club"
              >
                Join Our Club
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection('schedule')}
                className="border-2 border-primary-foreground text-primary-foreground px-8 py-3 text-lg font-semibold hover:bg-primary-foreground hover:text-primary"
                data-testid="button-view-schedule"
              >
                View Schedule
              </Button>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Volleyball player spiking the ball" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

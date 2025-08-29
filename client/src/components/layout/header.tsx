import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import nvchLogo from "@/assets/nvch-logo.jpg";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img 
                src={nvchLogo} 
                alt="NVCH Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" data-testid="text-club-name">NVCH</h1>
              <p className="text-xs text-muted-foreground" data-testid="text-club-tagline">Nepal Hamburg VolleyBall Club</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('teams')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-teams"
            >
              Teams
            </button>
            <button 
              onClick={() => scrollToSection('schedule')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-schedule"
            >
              Schedule
            </button>
            <button 
              onClick={() => scrollToSection('news')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-news"
            >
              News
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className="text-foreground hover:text-primary transition-colors"
              data-testid="link-contact"
            >
              Contact
            </button>
            <Button 
              onClick={() => window.location.href = "/api/login"}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-admin-login"
            >
              Admin Login
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => scrollToSection('home')} 
                className="text-foreground hover:text-primary transition-colors text-left"
                data-testid="link-mobile-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('teams')} 
                className="text-foreground hover:text-primary transition-colors text-left"
                data-testid="link-mobile-teams"
              >
                Teams
              </button>
              <button 
                onClick={() => scrollToSection('schedule')} 
                className="text-foreground hover:text-primary transition-colors text-left"
                data-testid="link-mobile-schedule"
              >
                Schedule
              </button>
              <button 
                onClick={() => scrollToSection('news')} 
                className="text-foreground hover:text-primary transition-colors text-left"
                data-testid="link-mobile-news"
              >
                News
              </button>
              <button 
                onClick={() => scrollToSection('contact')} 
                className="text-foreground hover:text-primary transition-colors text-left"
                data-testid="link-mobile-contact"
              >
                Contact
              </button>
              <Button 
                onClick={() => window.location.href = "/api/login"}
                className="bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                data-testid="button-mobile-admin-login"
              >
                Admin Login
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

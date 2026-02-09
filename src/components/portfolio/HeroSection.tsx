import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Download, ChevronDown } from "lucide-react";
import profilePhoto from "@/assets/image.jpeg";

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center navy-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      <div className="section-container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-primary-foreground space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-medium">Available for New Opportunities</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
              Saurabh Singh
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/80 font-medium">
              Procurement & Estimation Engineer
              <span className="text-accent"> | </span>
              Civil Engineer
            </p>
            
            <p className="text-lg text-primary-foreground/70 max-w-xl leading-relaxed">
              Building cost-efficient solutions through precise estimation, strategic procurement, 
              and seamless project coordination for infrastructure excellence.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#contact">
                  <Mail className="w-5 h-5" />
                  Get in Touch
                </a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#experience">
                  <Download className="w-5 h-5" />
                  View Experience
                </a>
              </Button>
            </div>

            {/* Quick Contact Info */}
            <div className="flex flex-wrap gap-6 pt-6 text-sm text-primary-foreground/70">
              <a href="mailto:saurabhsingh0904@gmail.com" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
                saurabhsingh0904@gmail.com
              </a>
              <a href="tel:+919140257606" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
                +91-9140257606
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Mumbai, India
              </span>
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className="flex justify-center lg:justify-end animate-fade-in animation-delay-200">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-accent/30 rounded-2xl" />
              <div className="absolute -bottom-4 -left-4 w-full h-full bg-accent/20 rounded-2xl" />
              
              {/* Profile Image Container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border-4 border-primary-foreground/20 shadow-2xl">
                <img 
                  src={profilePhoto} 
                  alt="Saurabh Singh - Civil Engineer"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-card text-card-foreground px-6 py-3 rounded-xl shadow-xl">
                <p className="text-3xl font-bold text-accent">6+</p>
                <p className="text-sm font-medium">Years Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/50 hover:text-accent transition-colors animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;

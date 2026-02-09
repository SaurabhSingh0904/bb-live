import { Briefcase, Target, Award, TrendingUp } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: Briefcase,
      title: "6+ Years",
      description: "Professional Experience"
    },
    {
      icon: Target,
      title: "50+",
      description: "Projects Delivered"
    },
    {
      icon: Award,
      title: "L&T Projects",
      description: "Major Collaborations"
    },
    {
      icon: TrendingUp,
      title: "Cost Efficient",
      description: "Value-Driven Approach"
    }
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
              About Me
            </div>
            
            <h2 className="section-title font-serif">
              Engineering Excellence Through 
              <span className="text-gradient-gold"> Strategic Procurement</span>
            </h2>
            
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A dedicated Civil Engineer with over 6 years of hands-on experience in 
                <strong className="text-foreground"> tendering, estimation, procurement, and project coordination</strong>. 
                My expertise spans across large-scale infrastructure projects, including international airports, 
                high-speed rail, and medical facilities.
              </p>
              
              <p>
                Currently serving as a <strong className="text-foreground">Procurement & Estimation Engineer at Bhatia Brothers FZE</strong>, 
                I manage end-to-end procurement processes, prepare accurate cost estimations, and maintain critical 
                tracking documents ensuring real-time project visibility.
              </p>
              
              <p>
                My career includes significant contributions to projects with 
                <strong className="text-foreground"> Larsen & Toubro, Reliance India Limited, and Welspun Enterprises</strong>, 
                where I developed comprehensive tender documents and cost analyses for multi-million dollar infrastructure developments.
              </p>
            </div>

            <div className="pt-4">
              <blockquote className="border-l-4 border-accent pl-4 italic text-muted-foreground">
                "Seeking challenging roles where my technical and financial expertise can contribute 
                to an organization's success while embracing new learning opportunities."
              </blockquote>
            </div>
          </div>

          {/* Right - Highlights Grid */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div 
                key={index}
                className="card-professional text-center p-8 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/10 text-accent mb-4">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

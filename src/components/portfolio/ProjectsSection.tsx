import { MapPin, Building2, Briefcase } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      name: "Hyderabad & Bangalore International Airports",
      client: "Larsen & Toubro (L&T)",
      location: "Hyderabad & Bangalore, India",
      scope: "Infrastructure development including terminal expansion, runway works, and support facilities",
      role: "Costing and tender estimation for infrastructure projects"
    },
    {
      name: "High-Speed Rail Project – C4 Package",
      client: "L&T Construction",
      location: "Gujarat, India",
      scope: "High-speed rail infrastructure development under the national HSR project",
      role: "Comprehensive tender documentation and cost analysis"
    },
    {
      name: "Model Economic Township",
      client: "Reliance India Limited",
      location: "Jhajjar, Haryana",
      scope: "Development of roads, drainage, and utility services for the township",
      role: "Project estimation and procurement coordination"
    },
    {
      name: "Patna Medical College & Hospital",
      client: "State Government",
      location: "Patna, Bihar",
      scope: "Infrastructure development including roads, buildings, and external works",
      role: "Tender preparation and quantity estimation"
    },
    {
      name: "Welspun Enterprises Project",
      client: "Welspun Enterprises Limited",
      location: "Bihar, India",
      scope: "Construction of balance works for infrastructure development",
      role: "Cost estimation and billing management"
    },
    {
      name: "Maharaja Agrasen Palace Road",
      client: "Private Developer",
      location: "Lonavala, Maharashtra",
      scope: "Construction including soil cutting/filling, GSB, DLC, and PQC",
      role: "Billing work and project coordination"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Portfolio
          </div>
          <h2 className="section-title font-serif">
            Major <span className="text-gradient-gold">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A showcase of significant infrastructure projects demonstrating expertise in 
            large-scale civil engineering and procurement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="card-professional group hover:border-accent/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm leading-tight">{project.name}</h3>
                    <p className="text-xs text-accent">{project.client}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                  <MapPin className="w-3 h-3" />
                  <span>{project.location}</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 flex-grow">{project.scope}</p>
                
                <div className="pt-4 border-t border-border">
                  <div className="flex items-start gap-2">
                    <Briefcase className="w-4 h-4 text-accent mt-0.5" />
                    <p className="text-xs text-foreground font-medium">{project.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

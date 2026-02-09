const ToolsSection = () => {
  const tools = [
    {
      name: "AutoCAD",
      description: "2D & 3D Design",
      level: "Advanced"
    },
    {
      name: "MS Office",
      description: "Excel, Word, PowerPoint",
      level: "Expert"
    },
    {
      name: "NetSuite ERP",
      description: "Procurement & PO Management",
      level: "Advanced"
    },
    {
      name: "Staad Pro",
      description: "Structural Analysis (v8.0)",
      level: "Intermediate"
    },
    {
      name: "Revit",
      description: "BIM Modeling",
      level: "Basic"
    }
  ];

  const certifications = [
    {
      title: "Trainee Engineer",
      organization: "Uttar Pradesh Rajkiya Nirman Nigam",
      year: "2018"
    },
    {
      title: "Suspension Bridge Design",
      organization: "SRMU Campus Certification",
      year: "2017"
    },
    {
      title: "AutoCAD Training",
      organization: "SRMU Campus Seminar",
      year: "2016"
    },
    {
      title: "Industrial Visit - Lucknow Metro",
      organization: "Larsen & Toubro",
      year: "2018"
    }
  ];

  return (
    <section id="tools" className="section-padding bg-background">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Tools & Software */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Technical Tools
            </div>
            <h2 className="section-title font-serif mb-8">
              Tools & <span className="text-gradient-gold">Software</span>
            </h2>

            <div className="space-y-4">
              {tools.map((tool, index) => (
                <div 
                  key={index}
                  className="card-professional flex items-center justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">{tool.name}</h3>
                    <p className="text-sm text-muted-foreground">{tool.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tool.level === 'Expert' ? 'bg-accent text-accent-foreground' :
                    tool.level === 'Advanced' ? 'bg-primary text-primary-foreground' :
                    'bg-secondary text-secondary-foreground'
                  }`}>
                    {tool.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="animate-slide-up animation-delay-200">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Credentials
            </div>
            <h2 className="section-title font-serif mb-8">
              Certifications & <span className="text-gradient-gold">Training</span>
            </h2>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="card-professional relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-accent/5 rounded-bl-full" />
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">{cert.organization}</p>
                    </div>
                    <span className="text-accent font-bold">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;

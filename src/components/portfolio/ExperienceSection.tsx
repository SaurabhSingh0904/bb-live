import { Calendar, MapPin, Building } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      company: "Bhatia Brothers FZE",
      role: "Procurement & Estimation Engineer",
      period: "Nov 2024 – Present",
      location: "Mumbai, India",
      responsibilities: [
        "Managing procurement process including RFQs, PO approvals via NetSuite, and vendor communication",
        "Preparing accurate cost estimations and quotations for successful bids and proposals",
        "Participating in key project meetings and resolving vendor queries efficiently",
        "Maintaining critical tracking documents: Bids Tracking, Enquiry Logs, Sales Analysis, Vendor Registration, and MIS Reports"
      ],
      current: true
    },
    {
      company: "M/s. Balajee Infratech & Construction Pvt. Ltd.",
      role: "Engineer – Tendering & Estimation",
      period: "Nov 2019 – Nov 2024",
      location: "India",
      responsibilities: [
        "Costing and tender estimation for infrastructure projects at Hyderabad and Bangalore International Airports for L&T",
        "Development of roads, drainage, and utility services for Model Economic Township (Reliance India Ltd., Jhajjar)",
        "High-Speed Rail Project C4 Package (Gujarat) for L&T Construction",
        "Patna Medical College & Hospital infrastructure development including roads, buildings, and external works",
        "Welspun Enterprises Limited (Bihar) – Construction of balance works",
        "Earthworks and aggregate supply for ITD Cementation India Ltd. (Uttar Pradesh)"
      ],
      previousRole: {
        title: "Assistant Engineer – Tendering & Estimation",
        projects: [
          "Maharaja Agrasen Palace Road, Lonavala – Construction & billing work including soil cutting/filling, GSB, DLC, and PQC",
          "Transcon Triumph, Andheri – Billing work for civil infrastructure"
        ]
      },
      current: false
    }
  ];

  return (
    <section id="experience" className="section-padding bg-background">
      <div className="section-container">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Career Journey
          </div>
          <h2 className="section-title font-serif">
            Professional <span className="text-gradient-gold">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A progressive career path demonstrating growth in responsibilities and expertise.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative animate-slide-up ${index % 2 === 0 ? 'md:pr-[50%] md:text-right' : 'md:pl-[50%]'}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Timeline Dot */}
                <div className={`hidden md:block absolute top-6 w-4 h-4 rounded-full border-4 ${exp.current ? 'bg-accent border-accent' : 'bg-card border-border'} ${index % 2 === 0 ? 'right-[calc(50%-8px)]' : 'left-[calc(50%-8px)]'}`}>
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-50" />
                  )}
                </div>

                <div className={`card-professional ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  {exp.current && (
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full mb-3">
                      Current Role
                    </span>
                  )}
                  
                  <h3 className="text-xl font-semibold text-foreground mb-1">{exp.role}</h3>
                  
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className={`space-y-2 text-sm text-muted-foreground ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.previousRole && (
                    <div className={`mt-6 pt-6 border-t border-border ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                      <h4 className="font-medium text-foreground mb-3">{exp.previousRole.title}</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {exp.previousRole.projects.map((proj, projIndex) => (
                          <li key={projIndex} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-2 flex-shrink-0" />
                            <span>{proj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

import { 
  FileText, 
  Calculator, 
  Users, 
  ClipboardList, 
  BarChart3, 
  Building2,
  Package,
  FileSpreadsheet
} from "lucide-react";

const SkillsSection = () => {
  const coreSkills = [
    {
      icon: Package,
      title: "Procurement & RFQs",
      description: "End-to-end procurement processes, RFQ assignments, PO approvals, and vendor communication"
    },
    {
      icon: FileText,
      title: "Tender Documentation",
      description: "Preparation of comprehensive tender documents within strict deadlines"
    },
    {
      icon: Calculator,
      title: "Cost Estimation & Costing",
      description: "Accurate project cost analysis, material estimation, and feasibility studies"
    },
    {
      icon: FileSpreadsheet,
      title: "BOQ & Billing",
      description: "Bill of Quantities preparation, payment processing, and quantity take-offs"
    },
    {
      icon: Users,
      title: "Vendor Coordination",
      description: "Vendor registration, communication, and relationship management"
    },
    {
      icon: BarChart3,
      title: "MIS & Reporting",
      description: "Bids tracking, enquiry logs, sales analysis, and project progress visibility"
    },
    {
      icon: ClipboardList,
      title: "Project Coordination",
      description: "Cross-functional alignment, meeting participation, and query resolution"
    },
    {
      icon: Building2,
      title: "Infrastructure Projects",
      description: "Roads, drainage, utilities, buildings, and large-scale civil works"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            Core Skills
          </div>
          <h2 className="section-title font-serif">
            Areas of <span className="text-gradient-gold">Expertise</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Comprehensive skill set developed through 6+ years of hands-on experience 
            in procurement, estimation, and project execution.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreSkills.map((skill, index) => (
            <div 
              key={index}
              className="card-professional group hover:border-accent/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex flex-col h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <skill.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{skill.title}</h3>
                <p className="text-sm text-muted-foreground flex-grow">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

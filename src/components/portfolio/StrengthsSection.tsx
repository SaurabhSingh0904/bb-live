import { 
  Brain, 
  Clock, 
  MessageSquare, 
  Target,
  CheckCircle2,
  Zap,
  Shield,
  TrendingUp
} from "lucide-react";

const StrengthsSection = () => {
  const strengths = [
    {
      icon: Brain,
      title: "Analytical & Problem-Solving",
      description: "Strong ability to analyze complex data and develop effective solutions for project challenges"
    },
    {
      icon: Clock,
      title: "Time Management",
      description: "Efficient time management skills with ability to meet strict deadlines consistently"
    },
    {
      icon: MessageSquare,
      title: "Communication",
      description: "Excellent verbal and written communication for effective stakeholder coordination"
    },
    {
      icon: Target,
      title: "Accuracy & Precision",
      description: "Meticulous attention to detail in estimation and documentation processes"
    }
  ];

  const whyWorkWithMe = [
    {
      icon: TrendingUp,
      title: "Value-Driven",
      description: "Focused on delivering maximum value and ROI for every project"
    },
    {
      icon: Shield,
      title: "Cost-Efficient",
      description: "Expertise in optimizing costs without compromising quality"
    },
    {
      icon: CheckCircle2,
      title: "Deadline-Focused",
      description: "Proven track record of meeting project deadlines consistently"
    },
    {
      icon: Zap,
      title: "Detail-Oriented",
      description: "Comprehensive approach ensuring nothing falls through the cracks"
    }
  ];

  return (
    <section id="strengths" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Key Strengths */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Personal Qualities
            </div>
            <h2 className="section-title font-serif mb-8">
              Key <span className="text-gradient-gold">Strengths</span>
            </h2>

            <div className="space-y-4">
              {strengths.map((strength, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-accent/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                    <strength.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{strength.title}</h3>
                    <p className="text-sm text-muted-foreground">{strength.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Work With Me */}
          <div className="animate-slide-up animation-delay-200">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              Value Proposition
            </div>
            <h2 className="section-title font-serif mb-8">
              Why <span className="text-gradient-gold">Work With Me</span>
            </h2>

            <div className="space-y-4">
              {whyWorkWithMe.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg navy-gradient text-primary-foreground"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-primary-foreground/80">{item.description}</p>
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

export default StrengthsSection;

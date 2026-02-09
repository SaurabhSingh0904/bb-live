import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Download } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "saurabhsingh0904@gmail.com",
      href: "mailto:saurabhsingh0904@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91-9140257606",
      href: "tel:+919140257606"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Mumbai, India",
      href: null
    }
  ];

  return (
    <section id="contact" className="section-padding navy-gradient relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="text-center mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/10 text-primary-foreground text-sm font-medium mb-4">
            Let's Connect
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-primary-foreground mb-4">
            Get in <span className="text-gradient-gold">Touch</span>
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Ready to discuss your next project? Let's explore how my expertise in procurement 
            and estimation can add value to your organization.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {contactInfo.map((item, index) => (
            <div 
              key={index}
              className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-xl p-6 text-center backdrop-blur-sm animate-slide-up hover:bg-primary-foreground/10 transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-accent/20 text-accent mb-4">
                <item.icon className="w-7 h-7" />
              </div>
              <p className="text-primary-foreground/60 text-sm mb-1">{item.label}</p>
              {item.href ? (
                <a 
                  href={item.href}
                  className="text-primary-foreground font-medium hover:text-accent transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-primary-foreground font-medium">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="text-center animate-slide-up animation-delay-300">
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="mailto:saurabhsingh0904@gmail.com">
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:+919140257606">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

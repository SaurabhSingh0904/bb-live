import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground py-8">
      <div className="section-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
            <span>© 2025 Saurabh Singh. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-2 text-primary-foreground/70 text-sm">
            <span>B.Tech Civil Engineering</span>
            <span className="text-accent">•</span>
            <span>Procurement & Estimation Specialist</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

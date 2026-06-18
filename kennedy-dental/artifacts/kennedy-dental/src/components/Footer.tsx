import { SmilePlus } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-foreground-foreground py-12 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8">
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="bg-primary text-white p-2 rounded-xl">
                <SmilePlus className="w-6 h-6" />
              </div>
              <span className="font-bold text-xl text-white tracking-tight">
                Kennedy Dental Care
              </span>
            </a>
            <p className="text-white/60 leading-relaxed max-w-sm">
              Gentle, professional, and welcoming dental care in Brampton. Your comfort and health are our top priorities.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4 text-lg">Services</h4>
            <ul className="space-y-2 text-white/60">
              <li><a href="#services" className="hover:text-primary transition-colors">Teeth Cleaning</a></li>
              <li><a href="#whitening" className="hover:text-primary transition-colors">Teeth Whitening</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">General Dentistry</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Emergency Care</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4 text-lg">Contact</h4>
            <ul className="space-y-2 text-white/60">
              <li>220 Wexford Rd #6a</li>
              <li>Brampton, ON L6Z 4N7</li>
              <li>Canada</li>
              <li className="pt-2">
                <a href="tel:+19058463999" className="text-white hover:text-primary transition-colors font-medium">
                  +1 905-846-3999
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Kennedy Dental Care. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

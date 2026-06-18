import { motion } from "framer-motion";
import { Phone, Calendar, Sparkles, Smile, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/context/BookingContext";

export default function Hero() {
  const { openModal } = useBooking();
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-primary text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-primary" />
              <span>4.7 ★ Rated by 173 Patients</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6 tracking-tight">
              Gentle, Professional Dental Care in <span className="text-primary relative whitespace-nowrap">
                <span className="relative z-10">Brampton</span>
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-secondary/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="transparent" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Trusted dental care with experienced doctors, friendly staff, and modern treatments for a healthier smile.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={openModal} data-testid="button-book-hero" className="font-semibold text-base h-14 px-8 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                <Calendar className="mr-2 w-5 h-5" /> Book Appointment
              </Button>
              <Button size="lg" variant="outline" className="font-semibold text-base h-14 px-8 rounded-full hover:bg-accent border-2">
                <Phone className="mr-2 w-5 h-5" /> +1 905-846-3999
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-auto lg:h-[600px] border-8 border-white">
              <img 
                src="/images/hero.png" 
                alt="Bright modern dental clinic reception area" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent mix-blend-overlay" />
            </div>

            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -15, 0] }} 
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-border"
            >
              <div className="bg-secondary/10 p-2 rounded-full text-secondary">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="font-semibold text-sm">Modern<br/>Treatments</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-border"
            >
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <Smile className="w-6 h-6" />
              </div>
              <div className="font-semibold text-sm">Pain-Free<br/>Experience</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

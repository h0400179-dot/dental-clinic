import { motion } from "framer-motion";
import { HeartPulse, Sparkles, Activity, ShieldCheck, Stethoscope, Syringe, Clipboard, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Services() {
  const services = [
    {
      title: "Teeth Cleaning",
      description: "Gentle and thorough professional cleaning to maintain your oral health.",
      icon: <Sparkles className="w-8 h-8" />,
    },
    {
      title: "Teeth Whitening",
      description: "Safe, effective in-clinic whitening for a brighter, more confident smile.",
      icon: <Sparkles className="w-8 h-8" />,
    },
    {
      title: "Tooth Extraction",
      description: "Painless extractions performed with the utmost care and precision.",
      icon: <Activity className="w-8 h-8" />,
    },
    {
      title: "Invisalign",
      description: "Clear, comfortable aligners to straighten your teeth discreetly.",
      icon: <Smile className="w-8 h-8" />, // Wait, I'll use Smile from lucide
    },
    {
      title: "General Dentistry",
      description: "Comprehensive care including fillings, crowns, and root canals.",
      icon: <Stethoscope className="w-8 h-8" />,
    },
    {
      title: "Dental Checkups",
      description: "Routine examinations and x-rays to catch issues early.",
      icon: <Clipboard className="w-8 h-8" />,
    },
    {
      title: "Preventive Care",
      description: "Sealants and fluoride treatments to protect against decay.",
      icon: <ShieldCheck className="w-8 h-8" />,
    },
    {
      title: "Emergency Dental Care",
      description: "Fast, reliable treatment for unexpected dental issues or pain.",
      icon: <Plus className="w-8 h-8" />,
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive dental care tailored to your unique needs. We use modern technology and gentle techniques to ensure the best outcomes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white/60 backdrop-blur-xl border-white/40 shadow-xl shadow-slate-200/50 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-14 h-14 rounded-2xl bg-accent text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Just adding Smile here since I used it above
import { Smile } from "lucide-react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Experienced, compassionate doctors",
    "Friendly and welcoming reception staff",
    "Focus on patient comfort and care",
    "Clear communication about treatments",
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[3/4] max-w-md mx-auto relative rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="/images/about.png" 
                alt="Friendly dentist with patient" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative background element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-accent rounded-[3rem] -z-10 rotate-6" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              A clinic that genuinely cares about <span className="text-primary">you</span>.
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              At Kennedy Dental Care, we believe visiting the dentist shouldn't be stressful. We provide professional, caring, and gentle dental treatment to the Brampton community. Our clinic is designed to be a calm, welcoming space where you are treated as a person, not just a patient number.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you need a routine checkup, cosmetic whitening, or more complex care, our team takes the time to explain your options clearly and ensure you're completely comfortable.
            </p>

            <ul className="space-y-4 mb-8">
              {highlights.map((item, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

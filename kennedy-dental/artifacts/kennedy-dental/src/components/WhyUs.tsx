import { motion } from "framer-motion";
import { Check, HeartHandshake, Smile, Award, MessageSquare, Coffee, Star, Users } from "lucide-react";

export default function WhyUs() {
  const points = [
    { text: "Gentle dentists", icon: <HeartHandshake className="w-6 h-6 text-primary" /> },
    { text: "Friendly reception staff", icon: <Smile className="w-6 h-6 text-primary" /> },
    { text: "Experienced hygienists", icon: <Award className="w-6 h-6 text-primary" /> },
    { text: "Clear explanations", icon: <MessageSquare className="w-6 h-6 text-primary" /> },
    { text: "Comfortable environment", icon: <Coffee className="w-6 h-6 text-primary" /> },
    { text: "Highly rated by patients", icon: <Star className="w-6 h-6 text-primary" /> },
    { text: "LGBTQ+ friendly clinic", icon: <Users className="w-6 h-6 text-primary" /> },
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Kennedy Dental Care?</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
            We are dedicated to providing a dental experience that feels completely different. No judgment, no rushing — just expert care in a welcoming space.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 flex items-center gap-3 hover:bg-white/20 transition-colors"
            >
              <div className="bg-white rounded-full p-1.5 shadow-sm">
                {point.icon}
              </div>
              <span className="font-semibold">{point.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

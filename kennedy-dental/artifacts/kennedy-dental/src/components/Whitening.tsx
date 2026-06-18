import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Whitening() {
  return (
    <section id="whitening" className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/50 to-white -z-10" />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
              Professional Teeth <span className="text-primary">Whitening</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Professional teeth whitening is a safe and effective way to remove stains and brighten your smile. In-clinic whitening treatments deliver more consistent and noticeable results than over-the-counter products while protecting tooth health.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Walk out of our clinic with a brilliantly bright smile in just one session. Our gentle formula ensures minimal sensitivity and maximum results.
            </p>
            <Button size="lg" className="rounded-full px-8 text-base h-14 shadow-lg shadow-primary/20">
              Book a Whitening Consultation
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            <div className="space-y-2">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
                <img 
                  src="/images/whitening-before.png" 
                  alt="Teeth before whitening" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center font-semibold text-muted-foreground">Before</div>
            </div>
            
            <div className="space-y-2 mt-8 md:mt-12">
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-[4/3]">
                <img 
                  src="/images/whitening-after.png" 
                  alt="Teeth after whitening" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center font-bold text-primary">After</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

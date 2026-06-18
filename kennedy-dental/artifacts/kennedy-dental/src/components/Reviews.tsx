import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Reviews() {
  const reviews = [
    {
      name: "Sarah M.",
      initials: "SM",
      text: "Great service, nice doctor and staff.",
    },
    {
      name: "James K.",
      initials: "JK",
      text: "Doctors and the assistants are very knowledgeable and nice people.",
    },
    {
      name: "Priya S.",
      initials: "PS",
      text: "All staff are very kind and very talented. The hygienist was excellent.",
    },
    {
      name: "Michael T.",
      initials: "MT",
      text: "I went there for teeth cleaning and my experience was good. The front desk was very welcoming and the doctor explained everything so well.",
    },
  ];

  return (
    <section id="reviews" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What Our Patients Say</h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="w-6 h-6 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-lg text-muted-foreground">
            Join the hundreds of happy patients who trust Kennedy Dental Care for their smiles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-border/50 shadow-lg hover:shadow-xl transition-shadow bg-accent/20">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-foreground/80 italic mb-6 flex-grow">"{review.text}"</p>
                  <div className="flex items-center gap-3 mt-auto">
                    <Avatar className="h-10 w-10 border border-primary/20">
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {review.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-semibold text-foreground">{review.name}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

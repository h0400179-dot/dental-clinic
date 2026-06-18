import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "Do you offer teeth cleaning in Brampton?",
      answer: "Yes, we offer comprehensive professional teeth cleaning services performed by our experienced and gentle hygienists.",
    },
    {
      question: "Do you provide professional teeth whitening?",
      answer: "Absolutely. We offer safe, in-clinic professional teeth whitening treatments that provide fast and noticeable results with minimal sensitivity.",
    },
    {
      question: "Can I call to book an appointment?",
      answer: "Yes! You can call us directly at +1 905-846-3999 to schedule your appointment, or use the booking form on this website.",
    },
    {
      question: "Is Kennedy Dental Care LGBTQ+ friendly?",
      answer: "Yes, we proudly are. We ensure a safe, welcoming, and entirely judgment-free environment for everyone in our community.",
    },
    {
      question: "Do you provide emergency dental care?",
      answer: "Yes, we handle dental emergencies. If you are in pain or have suffered a dental injury, please contact us immediately so we can prioritize your care.",
    },
    {
      question: "Where is the clinic located?",
      answer: "We are located at 220 Wexford Rd #6a, Brampton, ON L6Z 4N7, Canada. There is ample parking available.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our services and clinic.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full bg-white rounded-2xl p-6 shadow-sm border border-border">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b last:border-0 border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

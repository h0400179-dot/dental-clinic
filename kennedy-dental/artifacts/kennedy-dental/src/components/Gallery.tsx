import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    { src: "/images/gallery-1.png", alt: "Dentist examining patient" },
    { src: "/images/gallery-2.png", alt: "Teeth cleaning procedure" },
    { src: "/images/gallery-3.png", alt: "Friendly consultation" },
    { src: "/images/gallery-4.png", alt: "Modern dental equipment" },
  ];

  return (
    <section id="gallery" className="py-20 md:py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Clinic in Action</h2>
          <p className="text-lg text-muted-foreground">
            Take a look inside Kennedy Dental Care. A clean, bright, and welcoming environment designed for your comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="relative group overflow-hidden rounded-2xl shadow-md aspect-square bg-white"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.alt}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useInView, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";
import { Home, Star, MapPin } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Prime Locations",
      desc: "Exclusive neighborhoods & city centers",
    },
    {
      icon: <Home className="w-6 h-6" />,
      title: "Architectural Excellence",
      desc: "Designs that define elegance",
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Premium Amenities",
      desc: "Luxurious interiors & smart homes",
    },
  ];

  // Statistics counters
  const stats = [
    { label: "Properties Curated", value: 120 },
    { label: "Designers Collaborated", value: 55 },
    { label: "Happy Residents", value: 200 },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Text + Highlights + Stats */}
        <motion.div
          className="space-y-8"
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={{
            hidden: { opacity: 0, x: -50 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
          }}
        >
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            About Us
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl leading-snug mb-6">
            Redefining Luxury Living <br /> Through Timeless Design
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We specialize in curating premium residential properties that
            combine architectural excellence, prime locations, and refined
            living experiences. Each home we present is carefully selected to
            meet the expectations of discerning buyers.
          </p>

          {/* Highlights Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {highlights.map((h) => (
              <motion.div
                key={h.title}
                className="bg-gray-50 p-6 rounded-xl flex flex-col items-start gap-3 shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-2 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="text-primary mb-2">{h.icon}</div>
                <h3 className="font-semibold text-lg">{h.title}</h3>
                <p className="text-gray-500 text-sm">{h.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Statistics Counters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                className="flex flex-col items-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div
                  className="text-3xl font-bold text-primary"
                  animate={{ count: s.value }}
                  // Framer Motion tidak auto number, nanti pakai custom hook kalau mau animasi number
                >
                  {s.value}+
                </motion.div>
                <p className="text-gray-500">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          className="h-[480px] rounded-xl overflow-hidden relative"
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="Luxury Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Star, ShieldCheck, Diamond } from "lucide-react";

const features = [
  { icon: Star, text: "Curated high-end residences only" },
  { icon: ShieldCheck, text: "Discreet and confidential transactions" },
  { icon: Diamond, text: "Expert knowledge of luxury markets" },
  { icon: Star, text: "End-to-end acquisition support" },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 bg-white relative overflow-hidden">
      {/* Background subtle luxury blur */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Image */}
        <motion.div
          className="h-[480px] rounded-xl overflow-hidden"
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c"
            alt="Luxury Property"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
        </motion.div>

        {/* Text + List */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            Why Choose Us
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl mb-10 leading-snug">
            A Distinctive Approach <br /> to Luxury Real Estate
          </h2>

          <ul className="space-y-6">
            {features.map((f, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-4 group cursor-pointer"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                  <f.icon className="w-5 h-5" />
                </div>
                <p className="text-gray-700 text-lg font-medium group-hover:text-primary transition-colors">
                  {f.text}
                </p>
              </motion.li>
            ))}
          </ul>

          {/* CTA */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className="bg-primary text-white px-8 py-3 rounded-2xl text-lg font-medium hover:bg-black transition shadow-lg hover:shadow-2xl">
              Explore Our Properties
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

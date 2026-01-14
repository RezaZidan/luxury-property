import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-primary via-primary/90 to-primary/80 text-white overflow-hidden">
      {/* Subtle luxury background shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-8 relative z-10 text-center">
        {/* Heading */}
        <motion.h2
          className="font-heading text-4xl sm:text-5xl mb-6 leading-snug"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          Begin Your Journey <br /> Toward Elevated Living
        </motion.h2>

        {/* Subtext / yapping */}
        <motion.p
          className="text-white/80 mb-6 text-lg sm:text-xl leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Step into a world where sophistication meets comfort. Each of our
          curated residences is crafted to elevate your lifestyle and reflect
          your unique taste.
        </motion.p>

        <motion.p
          className="text-white/60 mb-10 text-sm sm:text-base"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Whether investing, relocating, or discovering your dream home, our
          expert team ensures a seamless, private, and prestigious experience.
        </motion.p>

        {/* Button */}
        <motion.a
          href="#contact"
          className="inline-block border border-white px-12 py-4 text-sm sm:text-base rounded-2xl font-medium hover:bg-white hover:text-primary transition shadow-lg hover:shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Contact Us
        </motion.a>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { Home, Key, MapPin } from "lucide-react";
import CountUp from "react-countup";

const services = [
  {
    title: "Exclusive Listings",
    desc: "Access to carefully curated luxury residences unavailable on public markets.",
    icon: Home,
    stat: 120,
  },
  {
    title: "Personal Consultation",
    desc: "Tailored guidance to match your lifestyle, investment goals, and preferences.",
    icon: Key,
    stat: 50,
  },
  {
    title: "Prime Locations",
    desc: "Properties situated in the most desirable and high-growth neighborhoods.",
    icon: MapPin,
    stat: 20,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-32 bg-gradient-to-b from-white via-gray-50 to-gray-100 overflow-hidden"
    >
      {/* Luxury subtle background circles */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-20 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            Services
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl leading-snug">
            Crafted Experiences, <br /> Not Just Transactions
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                glareEnable={true}
                glareMaxOpacity={0.1}
                className="bg-white bg-opacity-80 backdrop-blur-md p-10 rounded-3xl shadow-2xl relative cursor-pointer transition-transform transform hover:-translate-y-3 hover:scale-105"
              >
                {/* Icon */}
                <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full mb-6 transition-all duration-300 group-hover:scale-110">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Stat Badge */}
                <div className="absolute top-4 right-4 text-primary font-bold text-lg">
                  <CountUp end={service.stat} duration={2} />+
                </div>

                {/* Text */}
                <h3 className="font-heading text-xl mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.desc}
                </p>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="bg-primary text-white px-8 py-4 rounded-2xl text-lg font-medium hover:bg-black transition shadow-lg hover:shadow-2xl">
            Discover Your Luxury Home
          </button>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { properties } from "../../data/properties";
import { Link } from "react-router-dom";

export default function FeaturedProperties() {
  return (
    <section
      id="properties"
      className="py-32 bg-secondary relative overflow-hidden"
    >
      {/* Luxury ambient glow */}
      <div className="absolute -top-40 -right-40 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] bg-accent/10 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-20 gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent mb-3">
              Exclusive Collection
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl leading-tight">
              Featured Residences
            </h2>
          </div>

          <Link
            to="/properties"
            className="text-sm font-medium border-b border-primary pb-1 hover:text-primary transition-colors"
          >
            View All Properties
          </Link>
        </div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {properties.slice(0, 5).map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark luxury overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-lg mb-1">{property.title}</h3>
                <p className="text-sm text-gray-500">{property.location}</p>

                <div className="mt-4 flex items-center justify-between">
                  <p className="font-semibold">{property.price}</p>

                  <Link
                    to={`/properties/${property.slug}`}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    View Details →
                  </Link>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium shadow">
                {property.type}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import type { Property } from "../../data/properties";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <Link to={`/properties/${property.slug}`}>
      <motion.div
        className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
        whileHover={{ scale: 1.03, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="relative">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-64 object-cover"
          />

          {/* Badge Type */}
          <span className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            {property.type}
          </span>

          {/* Price Overlay */}
          <div className="absolute bottom-4 right-4 bg-white/90 text-primary font-semibold px-4 py-2 rounded-lg shadow-md text-sm">
            {property.price}
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-heading text-lg font-semibold mb-2 text-gray-900">
            {property.title}
          </h3>
          <p className="text-gray-500 text-sm mb-1">{property.location}</p>
          <p className="text-gray-700 text-sm">
            {property.description?.slice(0, 60)}...
          </p>
        </div>
      </motion.div>
    </Link>
  );
}

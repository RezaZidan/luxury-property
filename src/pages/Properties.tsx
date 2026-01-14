// Properties.tsx
import MainLayout from "../components/layout/MainLayout";
import PropertyCard from "../components/property/PropertyCard";
import PropertyFilter from "../components/property/PropertyFilter";
import { properties } from "../data/properties";
import type { Property } from "../data/properties";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Properties() {
  const [filteredProperties, setFilteredProperties] =
    useState<Property[]>(properties);

  const handleFilter = (filters: {
    location: string;
    type: string;
    price: string;
  }) => {
    let temp = properties;
    if (filters.location)
      temp = temp.filter((p) => p.location === filters.location);
    if (filters.type) temp = temp.filter((p) => p.type === filters.type);
    if (filters.price) {
      if (filters.price === "$200k – $500k")
        temp = temp.filter(
          (p) =>
            parseInt(p.price.replace(/\D/g, "")) >= 200000 &&
            parseInt(p.price.replace(/\D/g, "")) <= 500000
        );
      if (filters.price === "$500k – $1M")
        temp = temp.filter(
          (p) =>
            parseInt(p.price.replace(/\D/g, "")) >= 500000 &&
            parseInt(p.price.replace(/\D/g, "")) <= 1000000
        );
      if (filters.price === "$1M+")
        temp = temp.filter(
          (p) => parseInt(p.price.replace(/\D/g, "")) >= 1000000
        );
    }
    setFilteredProperties(temp);
  };

  return (
    <MainLayout hideNavbar>
      {/* Floating Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="fixed top-8 right-8 z-50"
      >
        <Link
          to="/"
          className="flex items-center gap-2 bg-white/30 backdrop-blur-lg px-5 py-3 rounded-2xl shadow-lg text-gray-900 hover:bg-white/50 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </Link>
      </motion.div>

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-start pt-32 text-center bg-gray-50 overflow-hidden">
        <motion.h1
          className="font-heading text-6xl sm:text-7xl mb-6 text-gray-900"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Our Exclusive Properties
        </motion.h1>
        <motion.p
          className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Curated residences that reflect prestige and refined living. Explore
          our handpicked collection of luxury homes.
        </motion.p>
      </section>

      {/* Filter Card */}
      <motion.div
        className="max-w-7xl mx-auto -mt-52 px-8 relative z-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <PropertyFilter onFilter={handleFilter} glassmorphic />
      </motion.div>

      {/* Property Grid */}
      <motion.div
        className="max-w-7xl mx-auto px-8 pb-32 mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {filteredProperties.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <PropertyCard property={p} hoverShadow />
          </motion.div>
        ))}
        {filteredProperties.length === 0 && (
          <p className="text-gray-500 col-span-3 text-center mt-10">
            No properties found.
          </p>
        )}
      </motion.div>
    </MainLayout>
  );
}

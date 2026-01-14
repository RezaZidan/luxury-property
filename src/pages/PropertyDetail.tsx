import MainLayout from "../components/layout/MainLayout";
import { useParams, Link } from "react-router-dom";
import { properties } from "../data/properties";
import type { Property } from "../data/properties";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function PropertyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const property: Property | undefined = properties.find(
    (p) => p.slug === slug
  );
  const [mainImage, setMainImage] = useState(property?.images[0]);

  if (!property) {
    return (
      <MainLayout hideNavbar>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-500 text-xl">Property not found.</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout hideNavbar>
      {/* Floating Back Button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-6 left-6 z-50"
      >
        <Link
          to="/properties"
          className="flex items-center gap-2 bg-white/40 backdrop-blur-xl px-5 py-3 rounded-full shadow-lg hover:bg-white/70 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </Link>
      </motion.div>

      {/* HERO */}
      <section className="relative pt-36 pb-24 text-center bg-gradient-to-b from-gray-50 to-white">
        <motion.h1
          className="font-heading text-5xl sm:text-6xl lg:text-7xl mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          {property.title}
        </motion.h1>

        <motion.p
          className="text-gray-600 text-lg sm:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {property.location} ·{" "}
          <span className="font-semibold">{property.price}</span>
        </motion.p>
      </section>

      {/* GALLERY */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-12 gap-8">
        {/* Main Image */}
        <div className="col-span-12 lg:col-span-8">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={mainImage}
                src={mainImage}
                alt={property.title}
                className="w-full h-[520px] object-cover"
                initial={{ opacity: 0.4, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="col-span-12 lg:col-span-4 flex lg:flex-col gap-4">
          {property.images.map((img, i) => (
            <motion.img
              key={i}
              src={img}
              alt=""
              onClick={() => setMainImage(img)}
              className={`h-28 w-full object-cover rounded-xl cursor-pointer transition
                ${
                  img === mainImage
                    ? "ring-2 ring-primary"
                    : "opacity-80 hover:opacity-100"
                }`}
              whileHover={{ scale: 1.05 }}
            />
          ))}
        </div>
      </div>

      {/* DETAILS */}
      <div className="max-w-7xl mx-auto px-6 mt-24 grid grid-cols-12 gap-16">
        {/* Left */}
        <div className="col-span-12 lg:col-span-8">
          <h2 className="font-heading text-3xl mb-6">Property Overview</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-12">
            {[
              ["Type", property.type],
              ["Bedrooms", property.bedrooms],
              ["Bathrooms", property.bathrooms],
              ["Area", `${property.area} m²`],
            ].map(([label, value]) => (
              <div
                key={label}
                className="bg-gray-50 p-5 rounded-xl text-center"
              >
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  {label}
                </p>
                <p className="font-semibold mt-2">{value}</p>
              </div>
            ))}
          </div>

          <h3 className="font-heading text-2xl mb-4">Description</h3>
          <p className="text-gray-600 leading-relaxed text-lg">
            This exclusive residence is designed for those who appreciate
            refined architecture, premium materials, and a seamless blend of
            indoor and outdoor living. Every detail has been carefully curated
            to deliver timeless elegance, comfort, and long-term value in one of
            the most desirable locations.
          </p>
        </div>

        {/* CTA */}
        <div className="col-span-12 lg:col-span-4">
          <motion.div
            whileHover={{ y: -4 }}
            className="sticky top-32 bg-white rounded-2xl shadow-2xl p-8"
          >
            <h3 className="font-heading text-2xl mb-4">
              Arrange a Private Viewing
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              Our luxury property advisor will assist you with personalized
              insights and scheduling.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium mb-3 hover:bg-black transition"
            >
              Contact Agent
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.04 }}
              className="w-full border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition"
            >
              Schedule Visit
            </motion.button>
          </motion.div>
        </div>
      </div>

      <div className="h-32" />
    </MainLayout>
  );
}

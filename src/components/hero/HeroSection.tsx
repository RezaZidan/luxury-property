import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Listbox } from "@headlessui/react";
import { ChevronDown } from "lucide-react";
import { properties } from "../../data/properties";

export default function HeroSection() {
  const navigate = useNavigate();

  const locations = Array.from(new Set(properties.map((p) => p.location)));
  const types = Array.from(new Set(properties.map((p) => p.type)));
  const priceRanges = ["$200k – $500k", "$500k – $1M", "$1M+"];

  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = () => {
    const query = new URLSearchParams({ location, type, price }).toString();
    navigate(`/properties?${query}`);
  };

  const renderListbox = (
    value: string,
    setValue: Function,
    options: string[],
    placeholder: string
  ) => (
    <Listbox value={value} onChange={setValue}>
      <div className="relative w-full">
        <Listbox.Button className="w-full bg-transparent border border-white text-white rounded-lg px-4 py-3 text-sm text-left flex justify-between items-center">
          {value || placeholder}
          <ChevronDown className="w-5 h-5 text-white" />
        </Listbox.Button>
        <Listbox.Options className="absolute mt-1 w-full bg-white text-black rounded-lg shadow-lg max-h-60 overflow-auto z-50">
          {options.map((opt) => (
            <Listbox.Option
              key={opt}
              value={opt}
              className={({ active }) =>
                `cursor-pointer select-none px-4 py-2 ${
                  active ? "bg-gray-100" : ""
                }`
              }
            >
              {opt}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    </Listbox>
  );

  return (
    <section
      id="home"
      className="relative min-h-screen -mt-20 flex items-center"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <motion.div
            className="max-w-3xl text-white"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="font-heading text-5xl sm:text-6xl leading-tight mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Discover a Home <br />
              That Defines Prestige
            </motion.h1>

            <motion.p
              className="text-lg text-white/90 mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Curated luxury residences in the most desirable locations,
              designed for those who seek more than just a place to live.
            </motion.p>

            {/* Search Card */}
            <motion.div
              className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl shadow-xl p-6 grid grid-cols-1 sm:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              {/* Custom Selects */}
              {renderListbox(location, setLocation, locations, "Location")}
              {renderListbox(type, setType, types, "Property Type")}
              {renderListbox(price, setPrice, priceRanges, "Price Range")}

              <button
                onClick={handleSearch}
                className="bg-primary text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-black transition"
              >
                Search Property
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

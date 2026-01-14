import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { properties } from "../../data/properties";
import { motion } from "framer-motion";

interface FilterProps {
  onFilter: (filters: {
    location: string;
    type: string;
    price: string;
  }) => void;
}

export default function PropertyFilter({ onFilter }: FilterProps) {
  /* ===============================
     URL QUERY STATE (SOURCE OF TRUTH)
  =============================== */
  const [searchParams, setSearchParams] = useSearchParams();

  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [type, setType] = useState(searchParams.get("type") || "");
  const [price, setPrice] = useState(searchParams.get("price") || "");

  /* ===============================
     OPTIONS FROM DATA
  =============================== */
  const [locations, setLocations] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);

  const priceRanges = ["$200k – $500k", "$500k – $1M", "$1M+"];

  useEffect(() => {
    setLocations(Array.from(new Set(properties.map((p) => p.location))));
    setTypes(Array.from(new Set(properties.map((p) => p.type))));
  }, []);

  /* ===============================
     SYNC STATE -> URL + FILTER
  =============================== */
  useEffect(() => {
    onFilter({ location, type, price });

    setSearchParams({
      location,
      type,
      price,
    });
  }, [location, type, price]);

  /* ===============================
     RESET
  =============================== */
  const handleReset = () => {
    setLocation("");
    setType("");
    setPrice("");
  };

  return (
    <motion.div
      className="bg-white rounded-xl p-6 grid grid-cols-1 sm:grid-cols-4 gap-4 shadow-lg"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* LOCATION */}
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none"
      >
        <option value="">Location</option>
        {locations.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      {/* TYPE */}
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none"
      >
        <option value="">Property Type</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* PRICE */}
      <select
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none"
      >
        <option value="">Price Range</option>
        {priceRanges.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      {/* RESET */}
      <button
        onClick={handleReset}
        className="bg-primary text-white rounded-lg px-6 py-3 text-sm font-medium hover:bg-black transition"
      >
        Reset
      </button>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="relative py-32 bg-white overflow-hidden">
      {/* Background luxury shapes */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Image / luxury visual */}
        <motion.div
          className="h-[480px] rounded-xl overflow-hidden relative"
          initial={{ opacity: 0, x: -50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://media.dekoruma.com/dekohouse/property/real-estate/SMRC-GNVA/perumahan-genova-at-summarecon-bandung-general-fasad-2.jpeg?auto=webp&dpr=1&fit=bounds&format=jpg&optimize=high&quality=20"
            alt="Luxury Property Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
        </motion.div>

        {/* Form + text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-widest text-accent mb-4">
            Get in Touch
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl mb-6 leading-snug">
            Connect with Our Experts <br /> for Exclusive Properties
          </h2>
          <p className="text-gray-700 mb-10 text-lg">
            Fill out the form and one of our luxury property specialists will
            reach out to provide a personalized consultation tailored to your
            aspirations.
          </p>

          {/* Form */}
          <form className="bg-gray-900 bg-opacity-90 rounded-3xl p-8 grid gap-6 shadow-lg">
            {/* Name */}
            <div className="flex flex-col">
              <label className="text-white/80 mb-1 text-sm">Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                className="border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 placeholder-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="text-white/80 mb-1 text-sm">Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                className="border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 placeholder-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col">
              <label className="text-white/80 mb-1 text-sm">Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="Inquiry about a villa"
                value={form.subject}
                onChange={handleChange}
                className="border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 placeholder-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col">
              <label className="text-white/80 mb-1 text-sm">Message</label>
              <textarea
                name="message"
                placeholder="Type your message here..."
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="border border-gray-700 bg-gray-800 text-white rounded-lg px-4 py-3 placeholder-white focus:outline-none focus:ring-2 focus:ring-accent transition"
              ></textarea>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="bg-accent text-white px-8 py-3 rounded-2xl text-lg font-medium hover:bg-primary transition shadow-lg hover:shadow-2xl"
            >
              Send Message
            </button>

            {/* Social Media */}
            <div className="flex items-center justify-center gap-6 mt-6">
              <a href="#" className="text-accent hover:text-white transition">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-accent hover:text-white transition">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-accent hover:text-white transition">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

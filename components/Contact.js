"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "UI/UX DESIGN",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "NAME IS REQUIRED";
    }
    if (!formData.email.trim()) {
      newErrors.email = "EMAIL IS REQUIRED";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "ENTER A VALID EMAIL ADDRESS";
    }
    if (!formData.message.trim()) {
      newErrors.message = "MESSAGE CANNOT BE EMPTY";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setIsSubmitted(true);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white border-b-4 border-black relative bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 border-b-4 border-black pb-8">
          <div className="inline-block bg-black text-[#FFE600] font-mono font-bold text-xs uppercase px-3 py-1 mb-3">
            // START A PROJECT
          </div>
          <h2 className="font-mono font-black text-4xl sm:text-6xl text-black uppercase tracking-tighter">
            GET IN TOUCH
          </h2>
          <p className="font-mono text-base font-bold text-black mt-2">
            Ready for unfiltered creative execution? Drop us a line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <div className="bg-white border-4 border-black p-8 shadow-brutal">
              <h3 className="font-mono font-black text-2xl uppercase mb-6 border-b-4 border-black pb-3">
                TAP WATER HQ
              </h3>

              <div className="space-y-6 font-mono font-bold text-base">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#FFE600] border-2 border-black">
                    <Mail className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="text-xs uppercase block text-black/60">DIRECT EMAIL</span>
                    <a href="mailto:hello@tapwater.design" className="hover:underline text-lg">
                      hello@tapwater.design
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#FFE600] border-2 border-black">
                    <MapPin className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="text-xs uppercase block text-black/60">STUDIO LOCATION</span>
                    <p className="text-lg">CHENNAI // TAMILNADU // REMOTE</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-[#FFE600] border-2 border-black">
                    <Clock className="w-6 h-6 text-black" />
                  </div>
                  <div>
                    <span className="text-xs uppercase block text-black/60">RESPONSE TIME</span>
                    <p className="text-lg">&lt; 24 HOURS GUARANTEED</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Brutalist Callout Block */}
            <div className="bg-[#FFE600] border-4 border-black p-6 shadow-brutal">
              <h4 className="font-mono font-black text-xl uppercase mb-2">
                ★ NO SALES PITCHES.
              </h4>
              <p className="font-sans font-semibold text-sm">
                You talk directly with senior designers and engineers. No account managers playing telephone.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#FFE600] border-4 border-black p-8 sm:p-12 shadow-brutal-lg text-black"
              >
                <div className="flex items-center gap-3 mb-6 border-b-4 border-black pb-4">
                  <CheckCircle2 className="w-10 h-10 text-black fill-white" />
                  <h3 className="font-mono font-black text-3xl sm:text-4xl uppercase tracking-tight">
                    MESSAGE RECEIVED!
                  </h3>
                </div>

                <p className="font-mono font-bold text-lg mb-6">
                  Thank you, <span className="underline">{formData.name}</span>. We received your brief for <span className="bg-black text-[#FFE600] px-2 py-0.5">{formData.service}</span>.
                </p>

                <p className="font-sans font-semibold text-base mb-8">
                  Our team is already reviewing your details. Expect an unfiltered project response sent to <strong className="underline">{formData.email}</strong> within 24 hours.
                </p>

                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", service: "UI/UX DESIGN", message: "" });
                  }}
                  className="bg-black text-white font-mono font-black text-sm uppercase px-6 py-3 border-2 border-black shadow-brutal hover:bg-white hover:text-black transition-colors"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border-4 border-black p-6 sm:p-10 shadow-brutal space-y-6"
                noValidate
              >
                <h3 className="font-mono font-black text-2xl uppercase border-b-4 border-black pb-3 mb-6">
                  PROJECT BRIEF FORM
                </h3>

                {/* Name Input */}
                <div>
                  <label className="block font-mono font-black text-sm uppercase mb-2 text-black">
                    YOUR NAME <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full bg-white border-4 ${
                      errors.name ? "border-red-600 focus:bg-red-50" : "border-black focus:bg-[#FFE600]/20"
                    } p-3.5 font-mono font-bold text-black focus:outline-none transition-colors rounded-none`}
                  />
                  {errors.name && (
                    <p className="font-mono text-xs font-black text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label className="block font-mono font-black text-sm uppercase mb-2 text-black">
                    YOUR EMAIL <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. sarah@brand.com"
                    className={`w-full bg-white border-4 ${
                      errors.email ? "border-red-600 focus:bg-red-50" : "border-black focus:bg-[#FFE600]/20"
                    } p-3.5 font-mono font-bold text-black focus:outline-none transition-colors rounded-none`}
                  />
                  {errors.email && (
                    <p className="font-mono text-xs font-black text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                {/* Service Select */}
                <div>
                  <label className="block font-mono font-black text-sm uppercase mb-2 text-black">
                    PRIMARY SERVICE NEEDED
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-white border-4 border-black p-3.5 font-mono font-bold text-black focus:outline-none focus:bg-[#FFE600]/20 rounded-none cursor-pointer"
                  >
                    <option value="UI/UX DESIGN">UI/UX DESIGN</option>
                    <option value="WEB DEVELOPMENT">WEB DEVELOPMENT</option>
                    <option value="BRANDING">BRANDING</option>
                    <option value="DIGITAL MARKETING">DIGITAL MARKETING</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block font-mono font-black text-sm uppercase mb-2 text-black">
                    PROJECT GOALS & TIMELINE <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your brand, scope, budget, and desired deadline..."
                    className={`w-full bg-white border-4 ${
                      errors.message ? "border-red-600 focus:bg-red-50" : "border-black focus:bg-[#FFE600]/20"
                    } p-3.5 font-mono font-bold text-black focus:outline-none transition-colors rounded-none`}
                  />
                  {errors.message && (
                    <p className="font-mono text-xs font-black text-red-600 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-[#FFE600] text-black font-mono font-black text-base uppercase py-4 border-4 border-black shadow-brutal hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  TRANSMIT BRIEF
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}

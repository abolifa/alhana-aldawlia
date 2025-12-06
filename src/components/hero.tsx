"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const mediaSequence = [
  { type: "image", src: "/images/hero-1.jpeg", duration: 7 },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => setIndex((p) => (p + 1) % mediaSequence.length),
      mediaSequence[index].duration * 1000
    );
    return () => clearTimeout(timer);
  }, [index]);

  const current = mediaSequence[index];

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center overflow-hidden bg-black"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.src}
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${current.src})` }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.8 }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/65" />

      <div className="absolute inset-0 mix-blend-soft-light opacity-30 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.25),transparent_70%)]" />

      <div className="absolute inset-0 mix-blend-overlay opacity-20 bg-[radial-gradient(circle_at_bottom,rgba(255,200,150,0.2),transparent_80%)]" />

      <div className="relative z-10 container max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        <motion.div
          className="text-white max-w-xl flex flex-col items-center justify-center gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/meta/logo.png"
            alt="logo"
            className="w-40 md:w-60 drop-shadow-[0_0_40px_rgba(255,255,255,0.45)] mx-auto"
          />

          <h1 className="text-4xl md:text-5xl font-bold leading-[1.3] drop-shadow-[0_6px_25px_rgba(0,0,0,0.7)]">
            شركة الهناء الدولية
          </h1>

          <p className="text-xl md:text-2xl text-white/90 drop-shadow-[0_4px_14px_rgba(0,0,0,0.8)]">
            لاستيراد المواد الغذائية والفواكه الطازجة
          </p>

          <a
            href="#products"
            className="inline-block mt-5 bg-red-600 text-white px-10 py-3 rounded-xl font-semibold text-lg hover:bg-red-700 transition shadow-[0_0_30px_rgba(255,0,0,0.4)]"
          >
            استعرض منتجاتنا
          </a>
        </motion.div>

        <div className="relative w-full md:w-1/2 flex justify-center items-end">
          <div className="absolute bottom-16 w-[85%] h-40 bg-[radial-gradient(circle,rgba(255,255,255,0.12),transparent)] blur-3xl opacity-40" />

          <div className="absolute bottom-8 w-[80%] h-[30px] rounded-full bg-black/70 blur-3xl opacity-70" />

          <div className="absolute bottom-4 w-[70%] h-5 rounded-full bg-black/60 blur-2xl opacity-60" />

          <div className="absolute bottom-0 w-[55%] h-3 rounded-full bg-black/80 blur-xl opacity-80" />

          <motion.img
            src="/images/product.png"
            alt="products"
            className="relative z-10 w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          />

          <div className="absolute bottom-20 w-[90%] h-[200px] bg-[radial-gradient(circle,rgba(255,255,255,0.15),transparent_80%)] blur-2xl opacity-30" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

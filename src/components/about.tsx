"use client";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full py-28 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,80,80,0.06),transparent_70%)]" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-red-200/20 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-200/20 blur-3xl rounded-full opacity-40" />

      <div className="relative z-10 container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-[1.2]">
              من نحن
            </h2>

            <p className="text-xl md:text-xl text-gray-700 leading-relaxed">
              الهناء الدولية… اسم يعني الجودة! نستورد أجود المواد الغذائية
              والفواكه الطازجة من أفضل المزارع والمصانع حول العالم، ونضمن وصولها
              إليكم بأعلى معايير السلامة والاهتمام، لنقدّم منتجات موثوقة تلبي
              احتياجات السوق الليبي بكل ثقة.
            </p>
            <a
              href="#contact"
              className="inline-block mt-4 bg-red-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:bg-red-700 transition shadow-[0_0_30px_rgba(255,0,0,0.4)]"
            >
              تواصل معنا
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="absolute inset-0 w-[85%] h-[85%] bg-[radial-gradient(circle,rgba(255,100,100,0.15),transparent_70%)] blur-3xl opacity-40" />

            <img
              src="/images/about.png"
              alt="About Us"
              className="relative z-10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.25)] w-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

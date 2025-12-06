"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Truck, BadgeCheck, Package } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "جودة موثوقة بمعايير عالمية",
    text: "نضمن أعلى مستويات الجودة والرقابة على جميع المنتجات لضمان سلامتها وطراوتها من بلد المنشأ إلى رف المتجر.",
  },
  {
    icon: Truck,
    title: "شبكة توريد قوية وموثوقة",
    text: "نستورد من موردين عالميين معتمدين لضمان استمرارية التوريد وثبات الجودة في كل دفعة.",
  },
  {
    icon: BadgeCheck,
    title: "أسعار تنافسية تناسب السوق",
    text: "نقدم منتجات عالية الجودة بأسعار مناسبة تلائم المستهلك والموزع وتضمن قيمة ممتازة مقابل السعر.",
  },
  {
    icon: Package,
    title: "تغليف حديث يحافظ على الطعم",
    text: "نستخدم أحدث تقنيات التعبئة والتغليف لضمان الحفاظ على النكهة، اللون، والقيمة الغذائية.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative w-full py-24 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,200,0,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,150,150,0.06),transparent_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6" dir="rtl">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-12"
        >
          لماذا تختار الهناء الدولية؟
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {features.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="p-8 rounded-3xl bg-white shadow-[0_5px_20px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col items-center text-center"
              >
                <Icon className="w-14 h-14 text-red-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

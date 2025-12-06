"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("to", "info@alhanaaldawlia.com.ly");

    try {
      const response = await fetch("https://relay.eratech.com.ly/send", {
        method: "POST",
        body: formData,
      });

      const text = await response.text();
      if (text.includes("OK")) {
        setSent(true);
        form.reset();
      } else {
        setError("⚠ حدث خطأ أثناء الإرسال");
      }
    } catch {
      setError("⚠ فشل الاتصال بالخادم");
    }
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-28 bg-[#fff5f5] overflow-hidden"
    >
      {/* Red Soft Gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(208,23,23,0.15),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,120,120,0.12),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6" dir="rtl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#b51212]">
            تواصل معنا
          </h2>
          <p className="text-gray-700 text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            شركة الهناء الدولية — جاهزون للتواصل والاستفسارات وشراكات التوريد.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-white rounded-3xl border border-red-100 shadow-[0_10px_30px_rgba(208,23,23,0.08)] p-10 space-y-10"
          >
            <div className="flex gap-5 items-start">
              <Phone className="w-7 h-7 text-[#d01717] shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">الهاتف</h4>
                <a
                  href="tel:+218912186060"
                  dir="ltr"
                  className="text-gray-700 hover:text-[#d01717] transition"
                >
                  +218 91 218 6060
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <Mail className="w-7 h-7 text-[#d01717] shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  البريد الإلكتروني
                </h4>
                <a
                  href="mailto:info@alhanaaldawlia.com.ly"
                  className="text-gray-700 hover:text-[#d01717] transition"
                >
                  info@alhanaaldawlia.com.ly
                </a>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <MapPin className="w-7 h-7 text-[#d01717] shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  العنوان
                </h4>
                <p className="text-gray-700">كرزاز - مصراته | ليبيا</p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[300px] border border-red-100 shadow-inner">
              <iframe
                src="https://maps.google.com/maps?q=32.34065861238693,15.094341084654713&z=15&output=embed"
                className="w-full h-full"
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="bg-white rounded-3xl border border-red-100 shadow-[0_10px_40px_rgba(208,23,23,0.08)] p-10 flex flex-col gap-6"
          >
            <input
              name="name"
              placeholder="الاسم بالكامل"
              required
              className="p-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-[#d01717] outline-none"
            />

            <input
              name="email"
              type="email"
              placeholder="البريد الإلكتروني"
              required
              className="p-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-[#d01717] outline-none"
            />

            <input
              name="phone"
              placeholder="رقم الهاتف"
              className="p-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-[#d01717] outline-none"
            />

            <input
              name="subject"
              placeholder="الموضوع"
              className="p-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-[#d01717] outline-none"
            />

            <textarea
              name="message"
              rows={6}
              placeholder="اكتب رسالتك..."
              required
              className="p-4 rounded-xl bg-gray-50 text-gray-900 border border-gray-300 focus:ring-2 focus:ring-[#d01717] outline-none"
            />

            {sent && (
              <p className="text-green-600 text-sm text-center">
                ✓ تم إرسال الرسالة بنجاح
              </p>
            )}
            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="py-4 rounded-xl bg-[#d01717] hover:bg-[#b51212] transition text-white font-bold text-lg disabled:opacity-50"
            >
              {loading ? "جارٍ الإرسال..." : "إرسال الرسالة"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

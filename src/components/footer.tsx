"use client";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#fff5f5] pt-20 pb-10 overflow-hidden">
      {/* Background soft red gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(208,23,23,0.12),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,120,120,0.10),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-6" dir="rtl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">
          {/* Column 1 — Logo & About */}
          <div className="space-y-5">
            <img src="/meta/logo.png" alt="Alhana Logo" className="w-40 mb-4" />
            <p className="text-gray-700 leading-relaxed">
              الهناء الدولية — شركة رائدة في استيراد المواد الغذائية بجودة عالية
              وتوزيعها داخل السوق الليبية وفق أعلى معايير السلامة.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-5">
            <h4 className="text-2xl font-bold text-[#d01717] mb-3">
              روابط سريعة
            </h4>

            <ul className="space-y-3 text-gray-700">
              <li>
                <a href="#hero" className="hover:text-[#d01717] transition">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#d01717] transition">
                  من نحن
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#d01717] transition">
                  منتجاتنا
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#d01717] transition">
                  لماذا نحن
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#d01717] transition">
                  تواصل معنا
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Contact Info */}
          <div className="space-y-6">
            <h4 className="text-2xl font-bold text-[#d01717] mb-3">
              معلومات التواصل
            </h4>

            <div className="flex items-start gap-4">
              <Phone className="text-[#d01717] w-6 h-6" />
              <a
                href="tel:+218912186060"
                dir="ltr"
                className="text-gray-700 hover:text-[#d01717] transition"
              >
                +218 91 218 6060
              </a>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#d01717] w-6 h-6" />
              <a
                href="mailto:info@alhanaaldawlia.com.ly"
                className="text-gray-700 hover:text-[#d01717] transition"
              >
                info@alhanaaldawlia.com.ly
              </a>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="text-[#d01717] w-6 h-6" />
              <p className="text-gray-700">كرزاز - مصراته | ليبيا</p>
            </div>

            <div className="flex items-start gap-4">
              <Globe className="text-[#d01717] w-6 h-6" />
              <p className="text-gray-700">www.alhanaaldawlia.com.ly</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-red-100 my-10"></div>

        {/* Bottom Bar */}
        <p className="text-center text-gray-600 text-sm" dir="rtl">
          © {new Date().getFullYear()} الهناء الدولية — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}

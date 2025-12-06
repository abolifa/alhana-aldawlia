"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const linePath =
  "M400 0 C450 400 200 800 400 1200 C600 1600 250 2000 450 2400 C650 2800 350 3200 400 3600";

const timelineItems = [
  {
    top: 200,
    side: "left",
    title: "زيت الراقي – دوار الشمس",
    text: "زيت نقي ذهبي اللون، مستخلص من أجود بذور دوار الشمس، يتميز بنكهة خفيفة وجودة عالية تجعله مثاليًا للطهي والقلي اليومي، مع ثبات ممتاز للحرارة.",
    image: "/products/arraqi.png",
    tilt: 10,
  },
  {
    top: 850,
    side: "right",
    title: "زيت الريان – دوار الشمس",
    text: "زيت نباتي صحي وخفيف، يحتوي على دهون غير مشبعة مفيدة للقلب. يتميز بنقاوة عالية وطعم متوازن يناسب المطابخ العائلية والاستخدامات المتعددة.",
    image: "/products/arryan.png",
    tilt: -10,
  },
  {
    top: 1500,
    side: "left",
    title: "سكر الريان الأبيض",
    text: "سكر ناعم عالي النقاء، يتميز ببياضه وجودته الممتازة. مناسب لتحضير الحلويات والمخبوزات والمشروبات، ويوفر طعماً نقياً وثابتاً في كل الاستخدامات.",
    image: "/products/sugar.png",
    tilt: 0,
  },
  {
    top: 2150,
    side: "right",
    title: "تونة الريان – قطع مختارة",
    text: "تونة عالية الجودة، مختارة بعناية، تمتاز بمذاق شهي وقوام متماسك. مثالية للساندويتشات والسلطات ووصفات الطعام الصحية والغنية بالبروتين.",
    image: "/products/tuna.png",
    tilt: 10,
  },
];

const Products = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 10%"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 20,
    mass: 0.4,
  });

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[2800px] bg-[#f8f4f0] overflow-hidden"
      id="products"
    >
      <motion.svg
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[2800px]"
        viewBox="0 0 800 3600"
        preserveAspectRatio="xMidYMin slice"
      >
        <motion.path
          d={linePath}
          stroke="#d01717"
          strokeWidth={10}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength }}
          fill="none"
        />
      </motion.svg>

      <div className="relative max-w-6xl mx-auto">
        {timelineItems.map((item) => (
          <motion.div
            key={item.title}
            className={`absolute max-w-md ${
              item.side === "left" ? "left-[6%]" : "right-[6%]"
            }`}
            style={{ top: item.top }}
            initial={{ opacity: 0, x: item.side === "left" ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ amount: 0.3, once: false }}
          >
            <div className="flex flex-col items-center">
              {item.image && (
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="max-h-96 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.25)]"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ rotate: item.tilt }}
                />
              )}

              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h3 className="text-2xl font-extrabold text-[#6a4a2d] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-[#5c4a35] leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;

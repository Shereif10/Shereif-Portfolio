"use client";

import { useRef } from "react";
import { m as motion } from "framer-motion";
import { styles } from "@/lib/styles";
import { owner } from "@/data";
import { useAfterFirstPaint } from "@/lib/useAfterFirstPaint";
import { useInView } from "@/lib/useInView";
import { ComputersCanvas } from "./canvas";

export default function Hero() {
  // Start the 3D scene after first paint, once the browser is idle, so the
  // heading and navigation render and respond before three.js boots.
  const show3D = useAfterFirstPaint();
  // Stop rendering frames while the hero is scrolled away.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { rootMargin: "200px" });

  return (
    <section ref={ref} className="relative w-full h-[100svh] min-h-[560px] mx-auto">
      <div
        className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff] " />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I&apos;m <span className="text-[#915eff]">{owner.name}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>{owner.heroSubtitle}</p>
        </div>
      </div>

      {show3D && <ComputersCanvas active={inView} />}

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about" aria-label="Scroll to the About section">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
}

"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";



export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} data-watermark="FCPRODUCTION" className="theme-light relative py-20 md:py-32 px-6 lg:px-12 overflow-hidden"
      style={{ background: "var(--bg)" }}>

      {/* Bokeh */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none bokeh-b"
        style={{ background: "rgba(var(--ink),0.03)" }} aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[120px] pointer-events-none bokeh-c"
        style={{ background: "rgba(var(--ink),0.02)" }} aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: "rgba(var(--ink),0.06)" }} aria-hidden="true" />

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-10 md:mb-20"
        >
          <p className="section-label mb-6">De Maker</p>
          <h2 className="text-white font-black uppercase" style={{ fontSize: "clamp(3rem, 10vw, 8rem)", lineHeight: 0.9, letterSpacing: "-0.02em" }}>
            Over Mij
          </h2>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-16 md:gap-20 lg:gap-24 items-center">

          {/* Left: portrait */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-[28px] glass-photo" style={{ background: "#111" }}>
              <Image
                src="/about-lens.jpg"
                alt="Farachmond richt zijn camera recht in de lens"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: "cover", objectPosition: "center 45%" }}
              />
            </div>
            {/* Derde foto: in de studio, half over de linkerbovenhoek */}
            <div className="absolute -top-6 left-3 md:-top-10 md:-left-6 w-[52%] md:w-[55%] aspect-[4/3] overflow-hidden rounded-2xl md:rounded-[22px] glass-photo"
              style={{ border: "5px solid rgba(255,255,255,0.75)", background: "#111" }}>
              <Image
                src="/about-studio.jpg"
                alt="Farachmond achter een studiocamera"
                fill
                sizes="(max-width: 1024px) 55vw, 28vw"
                style={{ objectFit: "cover", objectPosition: "70% 30%" }}
              />
            </div>
            {/* Tweede foto: aan het werk, half over de grote foto */}
            <div className="absolute -bottom-8 right-3 md:-bottom-10 md:-right-6 w-[38%] md:w-[40%] aspect-[2/3] overflow-hidden rounded-2xl md:rounded-[22px] glass-photo"
              style={{ border: "5px solid rgba(255,255,255,0.75)", background: "#111" }}>
              <Image
                src="/about-camera.jpg"
                alt="Farachmond filmt tijdens een opdracht"
                fill
                sizes="(max-width: 1024px) 40vw, 20vw"
                style={{ objectFit: "cover", objectPosition: "60% center" }}
              />
            </div>
          </motion.div>

          {/* Right: text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="glass-panel p-6 sm:p-8 md:p-12"
          >
            <h3 className="text-white font-black text-4xl sm:text-5xl md:text-6xl uppercase mb-6 md:mb-8" style={{ lineHeight: 0.9, letterSpacing: "-0.02em" }}>
              Creëren<br />
              <span style={{ color: "rgba(var(--ink),0.3)" }}>Visuele</span><br />
              Verhalen
            </h3>

            <p className="leading-relaxed mb-4 text-base md:text-lg" style={{ color: "var(--text-muted)" }}>
              Ik ben een creatieve student en fotograaf/videograaf met een passie voor storytelling, design en content creatie.
            </p>
            <p className="leading-relaxed mb-4 text-sm" style={{ color: "var(--text-soft)" }}>
              Met FCPRODUCTION werk ik aan moderne visuals en projecten waarin sfeer, emotie en creativiteit samenkomen.
              Ik hou ervan om nieuwe ideeën uit te werken en mezelf steeds verder te ontwikkelen binnen video en design.
            </p>
            <p className="leading-relaxed mb-8 md:mb-12 text-sm" style={{ color: "var(--text-soft)" }}>
              Mijn doel is om content te maken die professioneel, uniek en impactvol aanvoelt.
            </p>


            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-6 md:mt-10"
            >
              <a href="#contact"
                className="rounded-full w-full sm:w-auto justify-center inline-flex items-center gap-3 px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-300 border"
                style={{ background: "rgb(var(--ink))", color: "rgb(var(--paper))", borderColor: "rgb(var(--ink))" }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = "transparent"; el.style.color = "rgb(var(--ink))"; }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = "rgb(var(--ink))"; el.style.color = "rgb(var(--paper))"; }}
              >Werk Met Mij</a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

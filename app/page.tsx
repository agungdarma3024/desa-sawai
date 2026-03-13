"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Camera, Compass, Play } from "lucide-react";
import Image from "next/image";

// Import GSAP
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Daftarkan plugin ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SawaiLandingPage() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    // 1. Animasi Parallax Hero: Teks turun dan memudar saat di-scroll ke bawah
    gsap.to(".hero-text", {
      y: 150,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true, // Efek terikat langsung dengan posisi scroll
      },
    });

    // 2. Animasi Bento Grid: Kartu muncul dari bawah secara bergantian (stagger)
    gsap.from(".bento-card", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2, // Jeda antar kartu
      ease: "power4.out",
      scrollTrigger: {
        trigger: ".bento-section",
        start: "top 75%", // Mulai animasi saat bagian atas section mencapai 75% layar
        toggleActions: "play none none reverse", // Mainkan saat masuk, kembalikan saat scroll naik
      },
    });
  }, { scope: container }); // Scope membatasi pencarian class hanya di dalam container ini

  return (
    <main ref={container} className="min-h-screen bg-white selection:bg-black selection:text-white">
      
      {/* SECTION 1: HERO */}
      <section className="hero-section relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-zinc-100 rounded-full blur-[120px] opacity-70 -z-10" />

        <div className="hero-text text-center z-10 w-full max-w-5xl">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-zinc-200 bg-white/50 backdrop-blur-md mb-8">
            <span className="flex h-2 w-2 rounded-full bg-black"></span>
            <span className="text-xs font-medium tracking-widest uppercase text-zinc-600">
              Maluku, Indonesia
            </span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-8 bg-gradient-to-b from-black via-zinc-800 to-zinc-400 bg-clip-text text-transparent">
            SAWAI.
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg md:text-2xl text-zinc-500 font-light leading-relaxed mb-12">
            Experience the unfiltered beauty of Indonesia's oldest village. Where towering limestone cliffs meet pristine, crystal-clear waters.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-black text-white rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-2xl flex items-center gap-2">
              Start Exploring <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: DISCOVERY (BENTO GRID STYLE) */}
      <section className="bento-section py-32 px-6 md:px-12 bg-apple-gray">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 bento-card">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-black mb-6">
              Breathtaking. <br />
              <span className="text-zinc-400">By nature.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
            {/* Card 1 - Saleman Karst Cliffs */}
            <div className="bento-card md:col-span-2 relative rounded-[2.5rem] overflow-hidden bg-black p-10 flex flex-col justify-end group cursor-pointer shadow-2xl">
              {/* Gradient overlay agar teks tetap terbaca */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent z-10" />
              
              {/* Gambar Background dengan efek Zoom (Gaya Elegan) */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src="/sawai.jpg" 
                  alt="Limestone Cliffs"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80"
                />
              </div>
              
              <div className="relative z-20 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-zinc-300 font-medium mb-3 uppercase tracking-[0.2em] text-xs">Landmark</p>
                <h3 className="text-4xl md:text-5xl font-semibold tracking-tight">Saleman Karst Cliffs</h3>
              </div>
            </div>

            {/* Card 2 - Ora Beach */}
            <div className="bento-card relative rounded-[2.5rem] overflow-hidden bg-black p-10 flex flex-col justify-between group cursor-pointer shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 z-10" />
              
              {/* Gambar Background */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src="/sawai.jpg" 
                  alt="Crystal Clear Water"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-90"
                />
              </div>

              <div className="relative z-20 flex justify-end">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 text-white">
                  <Camera className="w-5 h-5" />
                </div>
              </div>

              <div className="relative z-20 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-zinc-300 font-medium mb-3 uppercase tracking-[0.2em] text-xs">Experience</p>
                <h3 className="text-3xl font-semibold tracking-tight">Ora Beach</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: BOTTOM DOCK (Tetap menggunakan Framer Motion untuk variasi) */}
      <section className="h-screen bg-black text-white relative flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 via-black to-black" />
        <div className="z-10 text-center px-4">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">
            Your journey <br/> begins here.
          </h2>
        </div>

        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute bottom-12 glass-panel-dark rounded-3xl p-3 flex items-center gap-4 z-20"
        >
          {/* Isi dock disederhanakan untuk contoh */}
          <button className="px-8 h-14 bg-white text-black font-semibold rounded-2xl hover:bg-zinc-200 transition-colors">
            Book Trip
          </button>
        </motion.div>
      </section>

    </main>
  );
}
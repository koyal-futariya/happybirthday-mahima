// app/components/Hero.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import BannerFlag from "./BannerFlag";
import { startConfetti } from "../utils/confetti";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const message = "HAPPY BIRTHDAY";
  const chars = message.split("");

  const positions = [
    { y: 0, r: -9 },
    { y: 10, r: -6 },
    { y: 24, r: -3 },
    { y: 34, r: 0 },
    { y: 40, r: 3 },
    { y: 0, r: 0 },
    { y: 40, r: -2 },
    { y: 34, r: 0 },
    { y: 26, r: 2 },
    { y: 18, r: 4 },
    { y: 10, r: 6 },
    { y: 6, r: 8 },
    { y: 3, r: 10 },
    { y: 0, r: 12 },
  ];

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => console.error("Playback failed:", error));
        }
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    setMounted(true);
    startConfetti();

    const timer = setTimeout(() => {
      if (audioRef.current) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => setIsPlaying(true))
            .catch(() => {
              console.log("Autoplay was prevented. User needs to interact first.");
            });
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden px-4 flex flex-col items-center bg-cover bg-center bg-no-repeat
                 pt-16 sm:pt-14 md:pt-0"
      style={{ backgroundImage: "url('/background.jpg')" }}
    >
      <audio ref={audioRef} loop src="/yaar-mera.mp3" className="hidden" />

      <div className="absolute inset-0 bg-black/12" />

      {/* top floating image */}
      <motion.div
        className="relative w-full z-10 pt-2"
        style={{ height: "18vh" }}              // mobile default
        // keep your original 23vh for md+ without changing laptop:
        // (inline style can’t do md:, so use a responsive class wrapper below)
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1.1], delay: 0.3 },
        }}
      >
        {/* responsive height wrapper */}
        <div className="relative h-[18vh] sm:h-[20vh] md:h-[23vh]">
          <motion.div
            className="relative w-[220px] h-[170px] sm:w-[260px] sm:h-[210px] md:w-[300px] md:h-[250px] mx-auto"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hbd1.png"
              alt="Birthday Celebration"
              fill
              className="object-contain object-top"
              priority
            />
          </motion.div>
        </div>
      </motion.div>

      {/* HAPPY BIRTHDAY curved ribbon */}
      <div className="absolute top-2 sm:top-3 md:top-4 left-0 right-0 z-30">
        <div className="relative w-full max-w-4xl mx-auto px-2 sm:px-3">
          <div className="relative flex justify-center gap-0.5 sm:gap-1 md:gap-2 pt-3 sm:pt-4 md:pt-5">
            {chars.map((char, idx) => {
              const cfg = positions[idx] ?? { y: 0, r: 0 };
              return (
                <div
                  key={`${char}-${idx}`}
                  className="relative"
                  style={{
                    transform: `translateY(${cfg.y}px) rotate(${cfg.r}deg)`,
                    transformOrigin: "top center",
                    transition: "transform 0.3s ease-out",
                  }}
                >
                  {/* your banner flag rendering (kept empty in your snippet) */}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* dotted bg */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#ffc2d9_1px,transparent_0)] [background-size:18px_18px]" />
      </div>

      {/* soft blobs */}
      <div className="pointer-events-none absolute -top-40 -left-32 h-72 w-72 rounded-full bg-pink-300/40 blur-3xl -z-10" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-80 w-80 rounded-full bg-rose-300/40 blur-3xl -z-10" />

      {/* main 2-column content */}
      <div
        className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center z-10
                   gap-8 md:gap-10
                   pt-6 sm:pt-8 md:pt-0"
      >
        {/* text side */}
        <div
          className={`order-1 md:order-1 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h1
            className={`text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 drop-shadow-sm transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            To the girl who made{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-700 via-red-500 to-red-700">
              ordinary days
            </span>{" "}
            feel magical ✨
          </h1>

          <p className="mt-4 sm:mt-5 text-sm md:text-base text-gray-800 max-w-xl">
            This isn&apos;t just a birthday wish. It&apos;s our memories, our stupid jokes,
            late-night rants and soft moments, all hidden in one little corner of the internet
            that belongs only to you, Mammu. ❤️
          </p>

          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#timeline"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-700 to-red-600 text-white
                         px-5 py-2.5 sm:px-6 sm:py-3 text-sm md:text-base font-semibold shadow-lg shadow-red-200
                         hover:opacity-90 active:scale-95 transition-all"
            >
              Start our story
              <span className="group-hover:translate-x-1 transition-transform">➜</span>
            </a>
            <a
              href="#fun"
              className="inline-flex items-center gap-2 rounded-full bg-white/90 text-red-700
                         px-4 py-2 sm:px-5 sm:py-2.5 text-xs md:text-sm font-medium border border-red-100 shadow-sm
                         hover:bg-white transition-all hover:text-red-800"
            >
              Play our silly quiz 😏
            </a>
          </div>

          <p className="mt-3 sm:mt-4 text-[11px] md:text-xs text-red-600/80">
            Tip: put your earphones on, breathe, and just scroll slowly. This is all for you. 🎧
          </p>
        </div>

        {/* polaroid side */}
        <div
          className={`order-2 md:order-2 relative transition-all duration-700 delay-150 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          } mt-6 sm:mt-8 md:mt-8`}
        >
          <div className="relative mx-auto w-[220px] sm:w-[260px] md:w-[300px] lg:w-[340px] rotate-[-3deg]">
            <div className="bg-white rounded-[26px] shadow-2xl border border-pink-100 px-4 pt-4 pb-6">
              <div className="overflow-hidden rounded-2xl bg-pink-50 aspect-[4/5] flex items-center justify-center">
                <img src="/cake.jpeg" alt="Mahima" className="h-full w-full object-cover" />
              </div>

              <div className="mt-3 flex justify-center">
                <button
                  onClick={togglePlayPause}
                  className="bg-pink-100 hover:bg-pink-200 text-pink-700 p-2 rounded-full shadow transition-all hover:scale-110
                             focus:outline-none focus:ring-2 focus:ring-pink-300 focus:ring-opacity-50"
                  aria-label={isPlaying ? "Pause music" : "Play music"}
                >
                  {isPlaying ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* taped mini pic (kept hidden below md like you had) */}
            <div className="hidden md:block absolute -right-28 -bottom-16 w-[180px] rotate-[7deg] transition-all duration-300 hover:scale-105 z-20">
              <div className="relative bg-white rounded-2xl shadow-xl border-2 border-pink-100 px-3 pt-3 pb-4">
                <div className="absolute -top-3 left-6 h-6 w-10 bg-pink-200/80 rounded-sm rotate-[-8deg]" />
                <div className="overflow-hidden rounded-xl bg-pink-50 aspect-[3/4] flex items-center justify-center">
                  <img src="/cafe.jpg" alt="Us together" className="h-full w-full object-cover" />
                </div>
   
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

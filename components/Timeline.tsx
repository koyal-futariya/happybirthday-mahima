// app/components/Timeline.tsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { memories } from "../data/memories";

export default function Timeline() {
  const [selectedYear, setSelectedYear] = useState("All");

  const filteredMemories =
    selectedYear === "All"
      ? memories
      : memories.filter((memory) => memory.yearOrDate.includes(selectedYear));

  return (
    <section
      id="timeline"
      className="py-16 md:py-22 px-4 bg-gradient-to-b from-pink-50 to-white"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16 relative"
        >
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500 mb-3 font-serif tracking-tight">
            Our Journey Since 2022
          </h2>
          <p className="text-pink-700/80 max-w-2xl mx-auto text-sm sm:text-base md:text-lg font-light">
            Every moment with you is a beautiful chapter in our story
          </p>
        </motion.div>

        <div className="relative">
          {/* Keep original laptop spine (md+) exactly; hide on mobile */}
          <div className="hidden md:block absolute top-0 left-1/2 w-0.5 h-full bg-gradient-to-b from-pink-200 via-pink-300 to-pink-200 transform -translate-x-1/2" />
          <div className="hidden md:block absolute top-0 left-1/2 w-4 h-4 -ml-2 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow-lg" />

          {/* Memories */}
          <div className="space-y-14 sm:space-y-16 md:space-y-24">
            {filteredMemories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                // Mobile: stack. Laptop (md+): same alternating row layout as your original.
                className={`relative flex flex-col md:flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-stretch md:min-h-[300px]`}
              >
                {/* Mobile-only dot + date row */}
                <div className="md:hidden flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow" />
                  <span className="text-xs font-medium text-pink-500 bg-pink-50 px-3 py-1 rounded-full">
                    {memory.yearOrDate}
                  </span>
                </div>

                {/* Image Section */}
                <div className="w-full md:w-full">
                  <div className="h-full rounded-2xl shadow-lg overflow-hidden transform hover:scale-[1.02] transition-all duration-500">
                    {memory.image && (
                      <div className="w-full h-full">
                        <img
                          src={memory.image}
                          alt={memory.title}
                          className="w-full h-auto md:h-full max-h-[420px] sm:max-h-[520px] md:max-h-[600px] object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Info Section */}
                <div
                  className={`w-full flex items-center ${
                    index % 2 === 0 ? "md:ml-8" : "md:mr-8"
                  } mt-5 md:mt-0`}
                >
                  <div
                    className={`bg-white/90 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg border border-pink-50 w-full ${
                      index % 2 === 0 ? "md:ml-auto" : "md:mr-auto"
                    }`}
                  >
                    {/* Keep your original badge for laptop; on mobile we already show it above */}
                    <div className="hidden md:block mb-4">
                      <span className="text-sm font-medium text-pink-500 bg-pink-50 px-3 py-1 rounded-full inline-block">
                        {memory.yearOrDate}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-pink-800 font-serif mb-3 md:mb-4">
                      {memory.title}
                    </h3>
                    <p className="text-pink-700/90 leading-relaxed mb-5 md:mb-6 text-sm sm:text-base">
                      {memory.description}
                    </p>
                    <div className="flex items-center text-xs sm:text-sm text-pink-400">
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        Memory #{memory.id}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline dot + connector (laptop view only — same as your original) */}
                <div className="hidden md:flex w-1/12 items-center justify-center relative">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 border-4 border-white shadow-lg z-10" />
                  {index < filteredMemories.length - 1 && (
                    <div
                      className={`absolute h-full w-0.5 bg-gradient-to-b from-pink-200 to-pink-300 ${
                        index % 2 === 0 ? "top-1/2" : "bottom-1/2"
                      }`}
                    />
                  )}
                </div>

                {/* Empty space for alternating layout (laptop only — same as your original) */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>

          {/* Bottom decorative element (laptop only, matches your original centered spine) */}
          <div className="hidden md:block absolute bottom-0 left-1/2 w-6 h-6 -ml-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow-lg" />
        </div>
      </div>
    </section>
  );
}

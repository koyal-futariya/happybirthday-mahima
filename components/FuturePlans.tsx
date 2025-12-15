// app/components/FuturePlans.tsx
"use client";

import { useEffect, useRef, useState } from 'react';
import { futurePlans } from "../data/future";
import { motion, AnimatePresence } from 'framer-motion';

import type { Variants } from 'framer-motion';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: 'easeOut' as const
    }
  }),
  hover: {
    y: -5,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: 'easeOut' as const
    }
  }
};

export default function FuturePlans() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [particles, setParticles] = useState<Array<{
    size: number;
    duration: number;
    delay: number;
    left: number;
    top: number;
    opacity: number;
  }>>([]);

  // Initialize particles and dynamic styles on client side only
  useEffect(() => {
    if (typeof window === 'undefined') return; // Skip during SSR
    
    setIsMounted(true);
    
    // Generate particles with random values
    const initialParticles = Array(20).fill(0).map((_, i) => ({
      size: Math.random() * 8 + 4,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 5,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: Math.random() * 0.1 + 0.05,
    }));
    
    setParticles(initialParticles);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll('.future-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        (card as HTMLElement).style.setProperty('--mouse-x', `${x}px`);
        (card as HTMLElement).style.setProperty('--mouse-y', `${y}px`);
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
        }
      });
    }, { threshold: 0.1 });

    const cards = document.querySelectorAll('.future-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Confetti effect
  const createConfetti = (e: React.MouseEvent) => {
    const colors = ['#f472b6', '#ec4899', '#db2777', '#be185d', '#9d174d'];
    const confettiCount = 10;
    
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      const size = Math.random() * 10 + 5;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      confetti.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        transform: translate(-50%, -50%) scale(0);
        animation: confetti 1s ease-out forwards;
        z-index: 1000;
      `;
      
      document.body.appendChild(confetti);
      
      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove();
      }, 1000);
    }
  };

  return (
    <>
      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(5px, 5px) rotate(1deg); }
          50% { transform: translate(0, 10px) rotate(0deg); }
          75% { transform: translate(-5px, 5px) rotate(-1deg); }
        }
        
        @keyframes confetti {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          100% { 
            transform: translate(
              calc(-50% + ${Math.random() * 100 - 50}px), 
              calc(-50% - ${Math.random() * 100 + 50}px)
            ) scale(1); 
            opacity: 0; 
          }
        }
        
        @keyframes gradientBorder {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        .future-card {
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.05);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
          perspective: 1000px;
        }
        
        .future-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            600px circle at var(--mouse-x, 0) var(--mouse-y, 0),
            rgba(255, 255, 255, 0.5),
            transparent 60%
          );
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 1;
        }
        
        .future-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            45deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.1) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: translateX(-100%);
          animation: shimmer 1.5s infinite;
          z-index: 1;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .future-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px -10px rgba(236, 72, 153, 0.3);
          border-color: rgba(255, 255, 255, 0.4);
        }
        
        .future-card:hover::before,
        .future-card:hover::after {
          opacity: 1;
        }
        
        .note-pin {
          position: absolute;
          top: -12px;
          left: 50%;
          transform: translateX(-50%) rotate(-4deg);
          width: 16px;
          height: 16px;
          background: linear-gradient(135deg, #fcd34d, #f59e0b);
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          z-index: 10;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .future-card:hover .note-pin {
          transform: translateX(-50%) rotate(8deg) scale(1.2);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }
        
        .note-pin::after {
          content: '';
          position: absolute;
          top: 2px;
          left: 2px;
          right: 2px;
          bottom: 2px;
          background: #fde68a;
          border-radius: 50%;
          border: 1px solid rgba(251, 191, 36, 0.5);
        }
        
        .emoji-float {
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
        }
        
        .future-card:hover .emoji-float {
          transform: scale(1.3) rotate(8deg);
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.15));
        }
        
        .card-content {
          position: relative;
          z-index: 2;
          height: 100%;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          border-radius: 14px;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .future-card:hover .card-content {
          background: rgba(255, 255, 255, 0.8);
          transform: translateZ(20px);
        }
        
        @media (max-width: 640px) {
          .future-card {
            margin: 0 4px;
            backdrop-filter: blur(8px);
          }
          
          .future-card::before {
            background: radial-gradient(
              300px circle at var(--mouse-x, 0) var(--mouse-y, 0),
              rgba(255, 255, 255, 0.4),
              transparent 50%
            );
          }
        }
      `}</style>
      
      <section
        ref={sectionRef}
        id="future"
        className="py-16 md:py-24 px-4 relative overflow-hidden"
      >
        {/* Static background that works on both server and client */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-white" />
        
        {/* Animated gradient background - only render on client */}
        {isMounted && (
          <div className="absolute inset-0 overflow-hidden opacity-60">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-pink-200/30 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-rose-100/40 via-transparent to-transparent" />
            
            {/* Floating particles */}
            <>
              {particles.map((particle, i) => (
                <motion.div 
                  key={i}
                  className="absolute rounded-full bg-pink-300/30"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: [0, particle.opacity, 0],
                    y: [0, -100],
                    x: [0, Math.random() * 100 - 50],
                  }}
                  transition={{
                    duration: particle.duration,
                    delay: particle.delay,
                    repeat: Infinity,
                    repeatType: 'reverse' as const,
                    ease: 'linear',
                  }}
                  style={{
                    width: `${particle.size}px`,
                    height: `${particle.size}px`,
                    left: `${particle.left}%`,
                    top: `${particle.top}%`,
                    filter: 'blur(4px)',
                  }}
                />
              ))}
            </>
          </div>
        )}
        
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div 
            className="text-center mb-16 md:mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-pink-100/50 border border-pink-200/50">
              <span className="text-xs font-medium text-pink-600 bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Future Dreams & Plans
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-pink-800 mb-5">
              <span className="bg-gradient-to-r from-pink-600 via-rose-500 to-pink-600 bg-clip-text text-transparent">
                Our Little Wish Board
              </span>
              <span className="ml-3 text-pink-400">✨</span>
            </h2>
            <p className="text-sm md:text-base text-pink-700/80 max-w-2xl mx-auto leading-relaxed">
              These are the bookmarks in my head for all the things I still want to do with you, my love.
            </p>
          </motion.div>

          <motion.div 
            ref={containerRef}
            className="relative max-w-6xl mx-auto rounded-3xl bg-white/40 backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/30 p-6 md:p-10 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0icGF0dGVybi1iZzEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0wIDBoNHY0SDB6IiBmaWxsPSIjZjBmOGZmIiBmaWxsLW9wYWNpdHk9IjAuMyIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuLWJnMSkiIG9wYWNpdHk9IjAuMiIvPjwvc3ZnPg==')] opacity-30"></div>
            
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-2 h-8 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full z-10 shadow-md" />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 rounded-full z-0 shadow-md" />

            <AnimatePresence>
              <motion.div 
                className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                initial="hidden"
                animate="visible"
                viewport={{ once: true, margin: "-100px" }}
              >
                {futurePlans.map((plan, index) => {
                  const isNote = index % 2 === 0;
                  const emojis = ['🌅', '📸', '🌠', '🌉', '🎡', '🏖️', '🌄', '🎢', '🏰', '🌌'];
                  const tags = ['Adventure', 'Date', 'Experience', 'Memory', 'Journey', 'Escape', 'Getaway', 'Dream', 'Plan', 'Wish'];
                  
                  if (isNote) {
                    return (
                      <motion.div
                        key={plan.id}
                        className="future-card group"
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        whileHover="hover"
                        onMouseEnter={() => setHoveredCard(index)}
                        onMouseLeave={() => setHoveredCard(null)}
                      >
                        <div className="note-pin" />
                        <div className="card-content p-6 flex flex-col h-full">
                          <div className="flex-1">
                            <span className="inline-block px-3 py-1 mb-4 text-xs font-medium rounded-full bg-amber-100/50 text-amber-700 border border-amber-200/50">
                              SOMEDAY SOON
                            </span>
                            <h3 className="text-lg font-bold text-amber-900 mb-3 leading-tight">
                              {plan.title}
                            </h3>
                            <p className="text-sm text-amber-800/90 leading-relaxed mb-4">
                              {plan.description}
                            </p>
                          </div>
                          <div className="flex justify-between items-center mt-auto pt-3 border-t border-amber-100">
                            <span className="text-xs font-medium text-amber-600">
                              {tags[index % tags.length]}
                            </span>
                            <div className="text-amber-400 group-hover:scale-110 transition-transform">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                              </svg>
                            </div>
                          </div>
                          <div className="absolute -right-4 -bottom-4 text-6xl opacity-5 transform rotate-12 pointer-events-none transition-all duration-500 group-hover:opacity-10">
                            {emojis[index % emojis.length]}
                          </div>
                        </div>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={plan.id}
                      className="future-card group"
                      custom={index}
                      variants={cardVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-50px" }}
                      whileHover="hover"
                      onMouseEnter={() => {
                        setHoveredCard(index);
                        createConfetti({ clientX: 0, clientY: 0 } as any);
                      }}
                    >
                      <div className="absolute -top-2 -right-2 h-6 w-6 bg-gradient-to-br from-pink-400 to-rose-500 rounded-full shadow-md z-10 flex items-center justify-center">
                        <span className="text-xs text-white">{index + 1}</span>
                      </div>
                      
                      <div className="card-content overflow-hidden h-full flex flex-col">
                        <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 to-rose-50 aspect-[4/3] flex items-center justify-center">
                          <motion.div 
                            className="emoji-float text-5xl md:text-6xl text-pink-300"
                            animate={hoveredCard === index ? { scale: 1.3, rotate: 8 } : { scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 10 }}
                          >
                            {emojis[index % emojis.length]}
                          </motion.div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-lg font-bold text-pink-900">
                                {plan.title}
                              </h3>
                              <span className="text-xs font-medium text-pink-600 bg-pink-50 px-2.5 py-1 rounded-full whitespace-nowrap ml-3 mt-0.5">
                                {tags[index % tags.length]}
                              </span>
                            </div>
                            <p className="text-sm text-pink-800/90 mb-4 leading-relaxed">
                              {plan.description}
                            </p>
                          </div>
                          
                          <div className="pt-3 border-t border-pink-100 flex items-center">
                            <div className="flex-1">
                              <div className="h-1.5 bg-pink-100 rounded-full overflow-hidden">
                                <motion.div 
                                  className="h-full bg-gradient-to-r from-pink-400 to-rose-400"
                                  initial={{ width: '0%' }}
                                  whileInView={{ width: `${(index % 5 + 1) * 20}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, delay: index * 0.1 }}
                                />
                              </div>
                            </div>
                            <span className="ml-3 text-xs font-medium text-pink-500 flex items-center">
                              <svg className="w-3.5 h-3.5 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                              Coming soon...
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <motion.div 
              className="relative mt-16 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative z-10 text-center">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 blur-xl opacity-70"></div>
                <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 border border-pink-200/50 shadow-sm mb-4">
                  <span className="text-xl">💝</span>
                </div>
                <p className="text-sm md:text-base text-pink-800/90 leading-relaxed bg-white/80 backdrop-blur-sm rounded-2xl py-4 px-6 shadow-sm border border-pink-100/50 relative z-10">
                  <span className="text-pink-400 text-lg mr-2">💖</span>
                  However these plans change, one thing stays: every version of "later" still has you in it, my love.
                  <span className="text-pink-400 text-lg ml-2">💖</span>
                </p>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 blur-xl opacity-70"></div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -left-10 -top-6 w-24 h-24 bg-pink-200/30 rounded-full filter blur-3xl -z-10"></div>
              <div className="absolute -right-10 -bottom-6 w-24 h-24 bg-rose-200/30 rounded-full filter blur-3xl -z-10"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

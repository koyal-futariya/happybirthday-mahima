'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import type { EmblaCarouselType as EmblaCarouselType } from 'embla-carousel';
import { NextButton, PrevButton } from '@/components/ui/CarouselButtons';

type VideoMemory = {
  id: string;
  title: string;
  date: string;
  videoUrl: string;
  thumbnail: string;
  description?: string;
};

const VIDEO_MEMORIES: VideoMemory[] = [
  {
    id: '1',
    title: 'Singing Together',
    date: '2022',
    videoUrl: '/home.mp4',
    thumbnail: '/cafe.jpg',
    description: 'Singing our favorite songs together',
  },
  {
    id: '2',
    title: 'College Days',
    date: '2022-2023',
    videoUrl: '/hair.mp4',
    thumbnail: '/manali.jpeg',
    description: 'Making memories in college',
  },
  {
    id: '3',
    title: 'Café Moments',
    date: '2023',
    videoUrl: '/home.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'Endless conversations over coffee',
  },
  {
    id: '4',
    title: 'College Days',
    date: '2022-2023',
    videoUrl: '/hair.mp4',
    thumbnail: '/manali.jpeg',
    description: 'Making memories in college',
  },
  {
    id: '5',
    title: 'Café Moments',
    date: '2023',
    videoUrl: '/home.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'Endless conversations over coffee',
  },
];

const VideoMemories = () => {
  const videoRefs = useRef<{[key: string]: HTMLVideoElement | null}>({});
  const [isMounted, setIsMounted] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoMemory | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    dragFree: false,
    containScroll: 'trimSnaps',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { align: 'start' },
      '(min-width: 1024px)': { align: 'start' },
    },
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Set up intersection observer for autoplay
  useEffect(() => {
    setIsMounted(true);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const videoId = entry.target.getAttribute('data-video-id');
          const video = videoId ? videoRefs.current[videoId] : null;
          
          if (entry.isIntersecting && video) {
            video.play().catch(error => {
              console.error('Autoplay failed:', error);
            });
          } else if (video) {
            video.pause();
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.6
      }
    );

    return () => {
      observer.disconnect();
      setIsMounted(false);
    };
  }, []);

  // Set up video refs and observers when videos change
  const setupVideoRef = useCallback((el: HTMLVideoElement | null, videoId: string) => {
    if (el) {
      videoRefs.current[videoId] = el;
      el.muted = true;
      el.playsInline = true;
      
      // Set up intersection observer for this video
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              el.play().catch(console.error);
            } else {
              el.pause();
            }
          });
        },
        { threshold: 0.6 }
      );
      
      observer.observe(el);
      
      // Cleanup function
      return () => {
        observer.unobserve(el);
        delete videoRefs.current[videoId];
      };
    }
  }, []);

  const openVideo = useCallback((video: VideoMemory) => {
    setIsClosing(false);
    setSelectedVideo(video);
    // Pause all videos when opening the modal
    Object.values(videoRefs.current).forEach(video => {
      if (video) video.pause();
    });
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  }, []);

  const closeVideo = useCallback(() => {
    setIsClosing(true);
    // Allow body scroll when modal is closed
    document.body.style.overflow = 'auto';
    
    // Wait for animation to complete before removing from DOM
    setTimeout(() => {
      setSelectedVideo(null);
      setIsClosing(false);
    }, 300);
  }, []);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedVideo) {
        closeVideo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo, closeVideo]);

  // Close modal when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node) && selectedVideo) {
        closeVideo();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [selectedVideo, closeVideo]);

  if (!isMounted) return null;

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto relative">
      {/* Video Modal with Animation */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isClosing ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={closeVideo}
          >
            <motion.div 
              ref={modalRef}
              initial={{ scale: 0.95, y: 20 }}
              animate={{ 
                scale: isClosing ? 0.95 : 1, 
                y: isClosing ? 20 : 0,
                opacity: isClosing ? 0 : 1 
              }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="relative w-full max-w-3xl my-8"
              onClick={e => e.stopPropagation()}
            >
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeVideo}
                className="absolute -top-10 right-0 bg-black/50 hover:bg-black/70 rounded-full p-2 z-10 transition-all duration-200 shadow-lg"
                aria-label="Close video"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="relative pt-[56.25%] rounded-xl overflow-hidden bg-black">
                  <video
                    src={selectedVideo.videoUrl}
                    className="absolute top-0 left-0 w-full h-full object-contain"
                    controls
                    autoPlay
                    loop
                    playsInline
                    onClick={e => e.stopPropagation()}
                  />
                </div>
                <div className="mt-4 px-2 text-white text-center">
                  <motion.h3 
                    className="text-2xl md:text-3xl font-bold mb-1"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    {selectedVideo.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-300 mb-3"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                  >
                    {selectedVideo.date}
                  </motion.p>
                  {selectedVideo.description && (
                    <motion.p 
                      className="mt-2 text-gray-300 max-w-2xl mx-auto"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {selectedVideo.description}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500/10 rounded-full filter blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-rose-500/10 rounded-full filter blur-3xl" />
      </div>

      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 bg-clip-text text-transparent mb-4">
          Video Memories
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-pink-400 to-rose-400 mx-auto mb-6 rounded-full" />
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Relive our special moments together
        </p>
      </div>

      <div className="relative px-8">
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="flex space-x-4">
            {VIDEO_MEMORIES.map((memory) => (
              <div key={memory.id} className="embla__slide flex-[0_0_90%] sm:flex-[0_0_45%] lg:flex-[0_0_30%] px-2">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-black rounded-xl shadow-lg overflow-hidden cursor-pointer group h-full flex flex-col"
                >
                  <div 
                    className="relative flex-1 overflow-hidden cursor-pointer"
                    onClick={() => openVideo(memory)}
                  >
                    <video
                      ref={(el) => setupVideoRef(el, memory.id)}
                      data-video-id={memory.id}
                      src={memory.videoUrl}
                      className="w-full h-full object-cover aspect-video"
                      loop
                      muted
                      playsInline
                      onClick={(e) => {
                        e.stopPropagation();
                        openVideo(memory);
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <h3 className="font-semibold text-white text-sm sm:text-base">{memory.title}</h3>
                      <p className="text-xs sm:text-sm text-white/80">{memory.date}</p>
                    </div>
                  </div>
                  {memory.description && (
                    <div className="p-4 bg-white dark:bg-gray-900">
                      <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm">{memory.description}</p>
                    </div>
                  )}
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10">
          <PrevButton onClick={scrollPrev} enabled={prevBtnEnabled} />
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10">
          <NextButton onClick={scrollNext} enabled={nextBtnEnabled} />
        </div>
      </div>
    </section>
  );
};

export default VideoMemories;

'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
type VideoMemory = {
  id: string;
  title: string;
  date: string;
  videoUrl: string;
  thumbnail: string;
  description?: string;
};

// --- Data ---
const VIDEO_MEMORIES: VideoMemory[] = [
  {
    id: '1',
    title: 'Rakhi Ceremony',
    date: '2022',
    videoUrl: '/rakhi.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'Majak, laughter, aur ek unexpected Rakhi moment',
  },
  {
    id: '2',
    title: 'College Days',
    date: '2023',
    videoUrl: '/hair.mp4',
    thumbnail: '/manali.jpeg',
    description: 'Making memories in college',
  },

  {
    id: '3',
    title: 'The Best See-Off ',
    date: '2023',
    videoUrl: '/travels.mp4',
    thumbnail: '/manali.jpeg',
    description: 'Memories, laughter, and one epic see-off ',
  },
   {
    id: '4',
    title: 'Manali',
    date: '2024',
    videoUrl: '/manali.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'A trip full of mountains, memories, and Manali vibes',
  },
  
  {
    id: '5',
    title: 'We 4 together',
    date: '2023',
    videoUrl: '/v4.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'One mistake, four students, all outside class ',
  },
  {
    id: '6',
    title: 'Us Cooking',
    date: '2024',
    videoUrl: '/cooking.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'Our first cooking adventure together in the kitchen',
  },
  {
    id: '7',
    title: 'Doing Adventures',
    date: '2024',
    videoUrl: '/zipline.mp4',
    thumbnail: '/cafe2.jpeg',
    description: 'Endless conversations over coffee',
  },
 {
    id: '8',
    title: 'Singing Together',
    date: '2025',
    videoUrl: '/home.mp4',
    thumbnail: '/cafe.jpg',
    description: 'No sur, no taal — only fun ',
  },
];

const VideoMemories = () => {
  // --- State & Refs ---
  const [selectedVideo, setSelectedVideo] = useState<VideoMemory | null>(null);
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());
  const modalRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  // --- Video Autoplay Optimization ---
  useEffect(() => {
    setIsMounted(true);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            // Play silently on hover/view
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 } // Play when 50% visible
    );

    const currentVideos = videoRefs.current;
    currentVideos.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => {
      currentVideos.forEach((video) => {
        if (video) observer.unobserve(video);
      });
      observer.disconnect();
    };
  }, [isMounted]);

  // --- Modal Handlers ---
  const openVideo = useCallback((video: VideoMemory) => {
    setSelectedVideo(video);
    // Pause background videos for performance
    videoRefs.current.forEach((v) => v.pause());
    document.body.style.overflow = 'hidden';
  }, []);

  const closeVideo = useCallback(() => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  }, []);

  // Keyboard & Click Outside Support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideo();
    };

    if (selectedVideo) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedVideo, closeVideo]);

  if (!isMounted) return null;

  return (
    <section className="relative py-20 px-4 max-w-7xl mx-auto min-h-screen">
      {/* --- Section Header --- */}
      <div className="text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6 tracking-tight">
            Captured Moments
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-400 to-pink-400 mx-auto mb-6 rounded-full blur-[1px]" />
          <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            A collection of our favorite memories, frozen in time and motion.
          </p>
        </motion.div>
      </div>

      {/* --- Grid Layout --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-fr max-w-5xl mx-auto">
        {VIDEO_MEMORIES.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-zinc-800"
            onClick={() => openVideo(memory)}
          >
            {/* Video Thumbnail / Preview */}
            <div className="relative aspect-[3/4] overflow-hidden cursor-pointer">
              <video
                ref={(el) => {
                  if (el) videoRefs.current.set(memory.id, el);
                }}
                src={memory.videoUrl}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loop
                muted
                playsInline
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-200" />

              {/* Play Button Icon Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg">
                  <svg className="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Card Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-200">
                <span className="inline-block px-3 py-1 mb-3 text-xs font-medium tracking-wider text-white uppercase bg-white/20 backdrop-blur-sm rounded-full border border-white/10">
                  {memory.date}
                </span>
                <h3 className="text-xl font-bold text-white mb-2 leading-tight drop-shadow-md">
                  {memory.title}
                </h3>
                {memory.description && (
                  <p className="text-sm text-gray-200 line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                    {memory.description}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- Fullscreen Modal --- */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Backdrop with Blur */}
            <div
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
              onClick={closeVideo}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 flex flex-col lg:flex-row h-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
              ref={modalRef}
            >
              {/* Close Button */}
              <button
                onClick={closeVideo}
                className="absolute top-4 right-4 z-10 p-2 text-white/70 hover:text-white bg-black/40 hover:bg-black/60 rounded-full backdrop-blur-md transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Video Player Section */}
              <div className="lg:w-2/3 bg-black flex items-center justify-center relative bg-[url('/grid-pattern.svg')]">
                <video
                  src={selectedVideo.videoUrl}
                  className="w-full h-full max-h-[50vh] lg:max-h-[85vh] object-contain"
                  controls
                  autoPlay
                  playsInline
                />
              </div>

              {/* Info Sidebar */}
              <div className="lg:w-1/3 bg-zinc-900/90 backdrop-blur-md border-l border-white/5 p-6 lg:p-8 flex flex-col justify-center overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-indigo-300 bg-indigo-500/10 rounded-full border border-indigo-500/20">
                    {selectedVideo.date}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                    {selectedVideo.title}
                  </h3>
                  {selectedVideo.description && (
                    <div className="prose prose-invert">
                      <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
                        {selectedVideo.description}
                      </p>
                    </div>
                  )}
                  
                  {/* Decorative Elements */}
                  <div className="mt-8 pt-8 border-t border-white/5 flex items-center gap-4">
                     <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                        VM
                     </div>
                     <div className="text-xs text-zinc-500 uppercase tracking-widest">
                        Video Memory Collection
                     </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoMemories;
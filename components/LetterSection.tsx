"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

// --- Types ---
type Photo = {
  id: number;
  url: string;
  rotation: number;
  x: number;
  y: number;
};

// Initial scattered positions (your original)
const PHOTOS: Photo[] = [
  { id: 1, url: "/gemini.jpeg", rotation: -4, x: 0, y: 0 },
  { id: 2, url: "/mandir.jpg", rotation: 3, x: 8, y: -8 },
  { id: 3, url: "/hadimba.jpeg", rotation: -2, x: -48, y: 8 },
  { id: 4, url: "/bdy.jpeg", rotation: 5, x: 58, y: 14 },
];

const BIRTHDAY_TEXT = `
Dear Mahima,

I don't know when it happened, but somewhere between all our small moments, you became someone really important to me. From the first awkward meetings to sitting together in class, from laughing over food to sharing things I never thought I could say out loud—you slowly became my safe place.

There were days filled with fun, jokes, and endless talking, and there were days when we sat quietly, sharing our worries and family problems, sometimes with tears, sometimes with silence. I never had the courage to open up like that with anyone before, but with you, it felt natural—like I didn't have to pretend or hold anything back.

Even when we fought or misunderstood each other, we never truly stopped caring. And I know there may be times when I do something wrong or something you don't like. All I ask is that you help me understand where I'm going wrong, instead of stopping the conversation. I'd rather learn and grow with you than lose the comfort we share.

Even now, when we're in different places, nothing feels distant. Every new thing that happens in my life, you're still the first person I want to tell. That says more than I could ever explain.

I'm grateful for you—for your presence, your time, your honesty, and the comfort you bring into my life just by being you. No matter where life takes us next, I know we'll keep choosing each other—making memories, eating too much food, laughing for hours, and always finding time for one another. I don't think the bond and trust I share with you could ever be replaced or changed by anyone else.

You mean more to me than words can fully say—but I hope this letter comes close.

Always,
Yours
`;

// --- Draggable Card Component ---
const DraggableCard = ({
  photo,
  zIndex,
  updateZIndex,
}: {
  photo: Photo;
  zIndex: number;
  updateZIndex: () => void;
}) => {
  const x = useMotionValue(photo.x);
  const y = useMotionValue(photo.y);

  // 3D Tilt Logic
  const rotateX = useSpring(useTransform(y, [-100, 100], [5, -5]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-5, 5]), {
    stiffness: 150,
    damping: 20,
  });

  return (
    <motion.div
      style={{
        x,
        y,
        rotateX,
        rotateY,
        zIndex,
        rotate: photo.rotation,
      }}
      drag
      dragElastic={0.1}
      // Keep your laptop behavior; only tighten on small screens by using smaller constraints
      dragConstraints={{
        left: -600,
        right: 600,
        top: -600,
        bottom: 600,
      }}
      whileDrag={{ scale: 1.05, cursor: "grabbing" }}
      onDragStart={updateZIndex}
      onPointerDown={updateZIndex}
      // Responsive sizing for mobile/tablet, identical on laptop (lg+) [web:1]
      className="
        absolute
        w-[14rem] h-[20rem]
        sm:w-[18rem] sm:h-[26rem]
        md:w-[21rem] md:h-[30rem]
        lg:w-[25rem] lg:h-[35rem]
        bg-white p-3 sm:p-4 lg:p-5
        shadow-[0_20px_50px_rgba(0,0,0,0.15)]
        rounded-sm cursor-grab border border-gray-100 flex flex-col origin-center
        touch-pan-y
      "
    >
      <div className="flex-1 bg-gray-200 overflow-hidden relative mb-3 sm:mb-4 lg:mb-5 pointer-events-none rounded-sm border border-gray-100/50">
        <div className="w-full h-full overflow-hidden">
          <img
            src={photo.url}
            alt="Memory"
            className="w-full h-full object-cover select-none pointer-events-none scale-110 hover:scale-125 transition-transform duration-300"
            style={{ transformOrigin: 'center center' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default function LetterSection() {
  const [showFullLetter, setShowFullLetter] = useState(false);

  const [topZIndex, setTopZIndex] = useState(10);
  const [cardZIndexes, setCardZIndexes] = useState<{ [key: number]: number }>({
    1: 1,
    2: 2,
    3: 3,
    4: 4,
  });

  const bringToFront = (id: number) => {
    setTopZIndex((prev) => prev + 1);
    setCardZIndexes((prev) => ({ ...prev, [id]: topZIndex + 1 }));
  };

  return (
    <div className="relative -mt-6 md:-mt-8">
      <div className="text-center relative z-10 px-1">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="px-1"
        >
          <h2 className="text-2xl xs:text-3xl md:text-5xl font-bold bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-1.5 md:mb-3 tracking-tight">
            A Letter For You
          </h2>
          <div className="w-16 xs:w-20 h-0.5 xs:h-1 bg-gradient-to-r from-indigo-400 to-pink-400 mx-auto mb-1.5 xs:mb-2 md:mb-3 rounded-full blur-[0.5px]" />
          <p className="text-sm xs:text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto font-light leading-snug xs:leading-relaxed px-1">
            Dear Mahima, <br className="hidden xs:block" />
            <span className="xs:hidden"> </span>I wanted to share a special message with you. Here it is:
          </p>
        </motion.div>
      </div>
      
      <div
        className="
          min-h-[calc(100vh-160px)] h-[600px] md:h-[800px] bg-white grid place-items-center overflow-hidden relative
          perspective-1000
          px-1.5 sm:px-3
          -mt-4 md:-mt-6
        "
    >
      
      {/* 1. CENTRAL PHOTO (Replaces Envelope) */}
      <div className="col-start-1 row-start-1 flex flex-col items-center justify-center z-0">
        <motion.div
          className="relative cursor-pointer group"
          onClick={() => setShowFullLetter(true)}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          {/* Photo Frame */}
          <div
            className="
              p-2 bg-white rounded-sm transform rotate-1
              max-w-[92vw]
              sm:max-w-[520px]
              md:max-w-[600px]
              lg:max-w-[650px]
            "
          >
            <img
              src="https://res.cloudinary.com/duz9xipfm/image/upload/v1765289672/142d31864c4aa6cea9d0ef10b41f694e-removebg-preview_wobh4w.png"
              alt="Birthday Highlight"
              className="w-full h-auto rounded-sm object-cover opacity-90 group-hover:opacity-100 transition-opacity"
            />
          </div>
        </motion.div>
      </div>

      {/* 2. DRAGGABLE PHOTOS STACK */}
      <div className="col-start-1 row-start-1 w-full h-full flex items-center justify-center pointer-events-none z-50">
        {PHOTOS.map((photo) => (
          <div key={photo.id} className="absolute pointer-events-auto flex items-center justify-center">
            <DraggableCard
              photo={photo}
              zIndex={cardZIndexes[photo.id]}
              updateZIndex={() => bringToFront(photo.id)}
            />
          </div>
        ))}
      </div>

      {/* 3. MODAL */}
      {showFullLetter && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
          onClick={() => setShowFullLetter(false)}
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            className="
              bg-[#fffdf0]
              w-full
              max-w-[95vw]
              sm:max-w-2xl
              md:max-w-2xl
              lg:max-w-3xl
              max-h-[85vh]
              overflow-y-auto
              p-4 sm:p-6 lg:p-8
              rounded-sm shadow-2xl relative
            "
            onClick={(e) => e.stopPropagation()}
          >
            {/* Paper Texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]" />
            {/* Decorative Border */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/70 to-transparent z-10 pointer-events-none" />

            <button
              onClick={() => setShowFullLetter(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-400 hover:text-red-500 transition-colors z-20"
              aria-label="Close letter"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="relative z-10 text-center">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-handwriting text-[#d32f2f] font-bold mb-5 sm:mb-7 lg:mb-8 transform -rotate-2">
                Happy Birthday!
              </h2>

              <div className="prose prose-sm sm:prose-base leading-relaxed font-serif text-gray-700 whitespace-pre-line text-left pl-3 sm:pl-4 border-l-2 border-red-100">
                {BIRTHDAY_TEXT}
              </div>

              <div className="mt-6 sm:mt-7 lg:mt-8 text-right">
                <span className="font-handwriting text-xl sm:text-2xl text-[#d32f2f]">
                  {" "}
                  - With Love
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
    </div>
  );
}
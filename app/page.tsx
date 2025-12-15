// app/page.tsx
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";

import LetterSection from "@/components/LetterSection";
import VideoMessages from "@/components/VideoMessages";
import CircularGallery from "@/components/CircularGallery";

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-pink-900">
      <Hero />
      <Timeline />
      <VideoMessages />
      <div style={{ height: '600px', position: 'relative' }}>
        <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02} />
      </div>
      
         <LetterSection />
 
    </main>
  );
}

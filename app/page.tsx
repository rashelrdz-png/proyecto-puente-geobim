'use client';
import { useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function Home() {
  const containerRef = useRef(null);
  const [frame, setFrame] = useState(1);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothScroll = useSpring(scrollYProgress, {
    damping: 30, 
    stiffness: 100
  });

  const brandingOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const frameIndex = useTransform(smoothScroll, [0, 1], [1, 54]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    setFrame(Math.min(54, Math.max(1, Math.round(latest))));
  });

  return (
    <main className="bg-black min-h-screen relative font-['Montserrat']">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;600&display=swap');
      `}</style>
      
      {/* BRANDING: Logo ajustado a w-60 para mayor equilibrio visual */}
      <motion.div 
        style={{ opacity: brandingOpacity }}
        className="fixed bottom-10 z-50 w-full flex flex-col items-center justify-center pointer-events-none px-4"
      >
        <img 
          src="/logo-final.png" 
          alt="GeoBIM" 
          className="w-60 h-auto object-contain mb-6" 
        />
        <h1 
          style={{ color: '#fbba37' }} 
          className="text-xl font-semibold tracking-[0.2em] uppercase"
        >
          PROYECTO MODELADO PUENTE MEXICO-PACHUCA
        </h1>
      </motion.div>

      {/* ANIMACIÓN */}
      <div ref={containerRef} className="h-[500vh] w-full relative">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="relative w-[90%] h-[75vh] flex items-center justify-center">
            <motion.img
              key={frame}
              src={`/bridge-images/frame_${frame.toString().padStart(3, '0')}.jpg`}
              alt="Deconstrucción"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
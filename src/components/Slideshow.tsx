import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SlideshowProps {
  images: string[];
  autoPlay?: boolean;
  interval?: number;
  zoomEffect?: boolean;
  aspectRatio?: string; // e.g. "aspect-video" or "aspect-[4/3]"
  overlayLabel?: string;
}

export default function Slideshow({
  images,
  autoPlay = true,
  interval = 4000,
  zoomEffect = true,
  aspectRatio = 'aspect-[16/10] md:aspect-video',
  overlayLabel
}: SlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      handleNext();
    }, interval);

    return () => clearInterval(timer);
  }, [isPlaying, interval, handleNext]);

  return (
    <div id="slideshow-container" className={`relative rounded-2xl overflow-hidden group select-none shadow-lg ${aspectRatio} bg-slate-900 border border-slate-200/50`}>
      {/* Dynamic Slide Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={images[currentIndex]}
            alt={`Slide ${currentIndex + 1}`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover select-none pointer-events-none ${
              zoomEffect && isPlaying ? 'animate-slow-pan' : ''
            }`}
          />
          {/* Subtle Dark Vignette & Gradient for text overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Manual Arrow Controls (Large touch targets for mobile) */}
      <button
        id="prev-slide-btn"
        onClick={(e) => {
          e.stopPropagation();
          handlePrev();
        }}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-300 pointer-events-auto border border-white/10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        id="next-slide-btn"
        onClick={(e) => {
          e.stopPropagation();
          handleNext();
        }}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-300 pointer-events-auto border border-white/10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Top Banner Details Tag */}
      {overlayLabel && (
        <div id="slide-overlay-label" className="absolute top-4 left-4 bg-slate-950/85 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 tracking-wider uppercase border border-slate-700/50">
          {overlayLabel}
        </div>
      )}

      {/* Bottom Status Counter & Controls */}
      <div id="slide-controls-footer" className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
        {/* Play/Pause Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsPlaying(!isPlaying);
          }}
          className="pointer-events-auto bg-black/50 hover:bg-black/75 text-white p-1.5 rounded-lg border border-white/10 transition-colors"
          title={isPlaying ? 'Pause Autoplay' : 'Play Autoplay'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        {/* Indicators Dots */}
        <div className="flex gap-1.5 items-center bg-black/35 backdrop-blur-sm px-2.5 py-1.5 rounded-full pointer-events-auto">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-amber-400 w-4' : 'bg-white/50 hover:bg-white'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Dynamic Photo Tracker Counter */}
        <div className="bg-slate-950/70 text-[10px] font-mono font-medium text-white px-2.5 py-1 rounded-md border border-white/5">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}

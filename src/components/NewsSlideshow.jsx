"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "DiCaprio's New Eco-Resort Opening",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    description: "Experience luxury with a conscience. Leonardo's latest project is now open for Gold members.",
  },
  {
    id: 2,
    title: "Taylor Swift's Surprise Private Concert",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop",
    description: "Black Tier members were treated to an intimate living room session in London last night.",
  },
  {
    id: 3,
    title: "Metallica World Tour: VIP Access",
    image: "https://images.unsplash.com/photo-1662990640498-7517e4add394?q=80&w=800&auto=format&fit=crop",
    description: "Get behind the scenes with the legends. Guaranteed backstage passes for our Gold enthusiasts.",
  },
  {
    id: 4,
    title: "The Future of Luxury: Private Jets",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
    description: "New partnership announced for Black Tier members providing seamless global travel.",
  },
];

export default function NewsSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % newsItems.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + newsItems.length) % newsItems.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section className="py-24 bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="p-3 rounded-2xl bg-accent/10 border border-accent/20">
            <Newspaper className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter text-foreground">Real-Time News</h2>
            <p className="text-muted text-sm font-medium">Updates from the world of elite icons</p>
          </div>
        </div>

        <div 
          className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden group shadow-2xl border border-card-border"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <Image 
                src={newsItems[currentIndex].image} 
                alt={newsItems[currentIndex].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-12 w-full max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-4 leading-tight text-foreground">
                    {newsItems[currentIndex].title}
                  </h3>
                  <p className="text-lg text-muted font-medium leading-relaxed">
                    {newsItems[currentIndex].description}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-6 right-6 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={prevSlide}
              className="p-4 rounded-full bg-background/20 backdrop-blur-md border border-card-border hover:bg-background/40 text-foreground transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="p-4 rounded-full bg-background/20 backdrop-blur-md border border-card-border hover:bg-background/40 text-foreground transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Progress Indicators */}
          <div className="absolute bottom-8 right-12 flex gap-2">
            {newsItems.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1 transition-all rounded-full ${
                  currentIndex === i ? "w-12 bg-accent" : "w-4 bg-muted/20 hover:bg-muted/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

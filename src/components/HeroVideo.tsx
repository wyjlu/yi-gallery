"use client";

import { useEffect, useRef, useState } from "react";

interface HeroVideoProps {
  heroSrc: string;
  heroType: "image" | "video" | null;
}

export default function HeroVideo({ heroSrc, heroType }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (heroType === "video" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
    setVisible(true);
  }, [heroType]);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {heroType === "video" ? (
        <video
          ref={videoRef}
          src={heroSrc}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : heroType === "image" ? (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroSrc})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="w-px h-32 bg-white/10" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />

      <div
        className={`absolute top-8 left-8 z-10 transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h1 className="text-white text-sm tracking-[0.3em] font-light">
          王燚 / Yi Wang
        </h1>
      </div>

      <div
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-300 ${
          visible ? "opacity-80 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-white/30 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

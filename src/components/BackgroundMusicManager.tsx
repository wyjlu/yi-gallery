"use client";

import { useEffect, useRef } from "react";

export default function BackgroundMusicManager() {
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio("/music/bg.ogg");
    audio.loop = true;
    audio.volume = 0.25;

    const handleInteraction = () => {
      if (!startedRef.current) {
        startedRef.current = true;
        audio.play().catch(() => {});
      }
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);
    document.addEventListener("keydown", handleInteraction);

    return () => {
      audio.pause();
      audio.remove();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  return null;
}

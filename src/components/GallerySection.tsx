"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { GallerySection as GallerySectionType } from "@/types/gallery";
import HorizontalImageSlider from "./HorizontalImageSlider";
import VideoBlock from "./VideoBlock";

interface GallerySectionProps {
  folder: string;
  imageGroups: GallerySectionType["imageGroups"];
  videos: GallerySectionType["videos"];
}

export default function GallerySection({ folder, imageGroups, videos }: GallerySectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const hasContent = imageGroups.length > 0 || videos.length > 0;
  if (!hasContent) return null;

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="py-16 md:py-24"
    >
      <div className="px-6 md:px-8 mb-8">
        <h2 className="text-white/90 text-xs tracking-[0.25em] font-light uppercase">
          {folder}
        </h2>
      </div>

      <div className="flex flex-col gap-8">
        {imageGroups.map((group) => (
          <div key={`${group.width}x${group.height}`}>
            <HorizontalImageSlider images={group.images} />
          </div>
        ))}

        {videos.map((video, i) => (
          <motion.div
            key={video.name}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{
              duration: 0.7,
              delay: 0.2 + i * 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <VideoBlock src={video.path} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

import galleryDataRaw from "@/data/gallery-data.json";
import type { GallerySection } from "@/types/gallery";
import HeroVideo from "@/components/HeroVideo";
import GallerySectionComponent from "@/components/GallerySection";
import BackgroundMusicManager from "@/components/BackgroundMusicManager";

const galleryData = galleryDataRaw as unknown as GallerySection[];

function findHero(): { src: string; type: "image" | "video" } | null {
  for (const section of galleryData) {
    for (const video of section.videos) {
      return { src: video.path, type: "video" };
    }
  }
  for (const section of galleryData) {
    for (const group of section.imageGroups) {
      if (group.images.length > 0) {
        return { src: group.images[0].path, type: "image" };
      }
    }
  }
  return null;
}

export default function Home() {
  const hero = findHero();

  return (
    <>
      <BackgroundMusicManager />

      <main className="min-h-screen bg-black">
        <HeroVideo heroSrc={hero?.src ?? ""} heroType={hero?.type ?? null} />

        {galleryData.map((section) => (
          <GallerySectionComponent
            key={section.folder}
            folder={section.folder}
            imageGroups={section.imageGroups}
            videos={section.videos}
          />
        ))}

        <footer className="py-16 text-center">
          <p className="text-white/15 text-xs tracking-[0.2em] font-light">
            王燚 / Yi Wang
          </p>
        </footer>
      </main>
    </>
  );
}

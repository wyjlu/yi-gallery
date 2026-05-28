export interface GalleryImage {
  type: "image";
  path: string;
  name: string;
}

export interface GalleryVideo {
  type: "video";
  path: string;
  name: string;
}

export interface ImageGroup {
  width: number;
  height: number;
  images: GalleryImage[];
}

export interface GallerySection {
  folder: string;
  imageGroups: ImageGroup[];
  videos: GalleryVideo[];
}

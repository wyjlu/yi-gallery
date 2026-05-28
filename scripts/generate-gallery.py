import json
from pathlib import Path
from PIL import Image

GALLERY_DIR = Path("public/gallery")
OUTPUT_PATH = Path("src/data/gallery-data.json")

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
VIDEO_EXTENSIONS = {".mp4", ".mov"}
TOLERANCE = 5

result = []

if GALLERY_DIR.exists():
    for folder in sorted(GALLERY_DIR.iterdir()):
        if not folder.is_dir():
            continue

        folder_name = folder.name
        images: list[tuple[int, int, dict]] = []
        videos: list[dict] = []

        for file in sorted(folder.iterdir()):
            ext = file.suffix.lower()
            path = f"/gallery/{folder_name}/{file.name}"

            if ext in IMAGE_EXTENSIONS:
                try:
                    with Image.open(file) as img:
                        w, h = img.size
                except Exception:
                    w, h = 0, 0

                images.append((w, h, {"type": "image", "path": path, "name": file.stem}))

            elif ext in VIDEO_EXTENSIONS:
                videos.append({"type": "video", "path": path, "name": file.stem})

        # Group images by similar dimensions
        groups: dict[tuple[int, int], list[dict]] = {}
        for w, h, item in images:
            # Find an existing group with similar dimensions
            matched_key = None
            for kw, kh in groups:
                if abs(kw - w) <= TOLERANCE and abs(kh - h) <= TOLERANCE:
                    matched_key = (kw, kh)
                    break

            if matched_key:
                groups[matched_key].append(item)
            else:
                groups[(w, h)] = [item]

        image_groups = [
            {"width": w, "height": h, "images": imgs}
            for (w, h), imgs in sorted(groups.items(), key=lambda x: -len(x[1]))
        ]

        if image_groups or videos:
            result.append({
                "folder": folder_name,
                "imageGroups": image_groups,
                "videos": videos,
            })

OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=2)

total_imgs = sum(len(g["images"]) for s in result for g in s["imageGroups"])
total_vids = sum(len(s["videos"]) for s in result)
print(f"Generated {OUTPUT_PATH} with {len(result)} sections ({total_imgs} images, {total_vids} videos)")

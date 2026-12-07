import Image from "next/image";

// Juice image frame: 6px corners, a flat ground colour while the picture loads,
// and the illustration set to cover the frame. Falls back to a quiet panel with
// the headline number when no illustration exists yet for that page.
export default function JImage({
  src,
  alt,
  height,
  ground = "#d8d5c7",
  sizes = "(min-width: 1280px) 250px, (min-width: 640px) 45vw, 100vw",
  priority = false,
  parallax = false,
  className = "",
  fallback,
}: {
  src?: string;
  alt: string;
  height: number | string;
  ground?: string;
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
  className?: string;
  fallback?: React.ReactNode;
}) {
  return (
    <div
      className={`j-frame ${parallax ? "j-parallax" : ""} ${className}`}
      style={{ height, background: ground }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="j-img object-cover"
        />
      ) : (
        fallback
      )}
    </div>
  );
}

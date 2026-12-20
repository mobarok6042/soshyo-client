import Image from "next/image";

/** Fills its parent, which must be "relative" and have a size. Accepts photos from any address. */
export function Photo({ src, alt, className = "", priority }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill unoptimized priority={priority} className={`object-cover ${className}`} />;
}

export function Avatar({ name, image, size = "size-10" }: { name: string; image?: string | null; size?: string }) {
  return (
    <span className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent font-semibold text-accent-content ${size}`}>
      {image ? <Photo src={image} alt="" /> : name.charAt(0).toUpperCase()}
    </span>
  );
}

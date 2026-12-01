import Image from "next/image";

/**
 * The U&I Interiors seal, cut out of its black square: a round black badge with a silver
 * ring that reads on white, grey and dark backgrounds alike, so it needs no tile behind it.
 * Used wherever the app shows its logo (sidebar, sign-in).
 */
export default function BrandMark({ size = 40, className = "" }) {
  return (
    <Image
      src="/brand/uandi-seal.png"
      alt="U&I Interiors"
      width={size}
      height={size}
      preload
      className={`shrink-0 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.18)] ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

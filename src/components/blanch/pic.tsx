import type { ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: string; priority?: boolean };

/** Imagen con AVIF (≈50 % menos peso) y WebP de respaldo. `priority` = imagen crítica del primer pantallazo. */
export default function Pic({ src, priority, loading, alt = "", ...rest }: Props) {
  const avif = src.replace(/\.webp$/, ".avif");
  return (
    <picture>
      {avif !== src && <source srcSet={avif} type="image/avif" />}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : loading ?? "lazy"}
        fetchPriority={priority ? "high" : rest.fetchPriority}
        decoding={priority ? "sync" : "async"}
        {...rest}
      />
    </picture>
  );
}

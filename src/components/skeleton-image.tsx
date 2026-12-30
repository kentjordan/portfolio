"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image with a gray skeleton in the picture's place until it has loaded.
 * Use it for every picture on the site. The skeleton is in globals.css. It's the
 * background of the <img> itself, so it always has the picture's size and
 * corners, and it goes away if the picture can't load.
 */
export default function SkeletonImage({ alt, ...props }: ImageProps) {
  const [loading, setLoading] = useState(true);
  const done = () => setLoading(false);

  return (
    <Image
      {...props}
      alt={alt}
      data-loading={loading || undefined}
      onLoad={done}
      onError={done}
    />
  );
}

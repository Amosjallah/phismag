import Image, { type ImageProps } from "next/image";
import { BLUR_PLACEHOLDER, optimizeUnsplashSrc } from "@/lib/image-url";

type Props = Omit<ImageProps, "src"> & {
  src: string;
};

/**
 * Next/Image with Unsplash tuning (auto format, quality) and a tasteful blur handoff.
 */
export function PhismagImage({
  src,
  quality = 90,
  placeholder = "blur",
  blurDataURL = BLUR_PLACEHOLDER,
  ...rest
}: Props) {
  return (
    <Image
      src={optimizeUnsplashSrc(src)}
      quality={quality}
      placeholder={placeholder}
      blurDataURL={placeholder === "blur" ? blurDataURL : undefined}
      {...rest}
    />
  );
}

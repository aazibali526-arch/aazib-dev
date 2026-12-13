import { getImageProps } from "next/image";
import Image from "next/image";
import type { ProjectImage as ProjectDataImage } from "@/data/projects";

const DESKTOP_MIN = "(min-width: 1025px)";
const TABLET_MIN = "(min-width: 768px)";
const desktopSizes = "40vw";
const tabletSizes = "50vw";
const mobileSizes = "100vw";

type SingleProjectImage = { src: string; alt: string };

export function ProjectPicture({
  image,
  sizes,
}: {
  image: ProjectDataImage | SingleProjectImage;
  sizes?: string;
}) {
  if ("src" in image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes ?? "100vw"}
        className="object-cover"
      />
    );
  }

  const desktopSrc = image.desktop.src;
  const tabletSrc = image.tablet.src;
  const mobileSrc = image.mobile.src;
  const responsiveSizes = {
    desktop: sizes ?? desktopSizes,
    tablet: sizes ?? tabletSizes,
    mobile: sizes ?? mobileSizes,
  };
  const shared = { alt: image.alt, fill: true, className: "object-cover" } as const;
  const desktop = getImageProps({
    ...shared,
    src: desktopSrc,
    sizes: responsiveSizes.desktop,
  });
  const tablet = getImageProps({
    ...shared,
    src: tabletSrc,
    sizes: responsiveSizes.tablet,
  });
  const mobile = getImageProps({
    ...shared,
    src: mobileSrc,
    sizes: responsiveSizes.mobile,
  });

  return (
    <picture>
      <source
        media={DESKTOP_MIN}
        srcSet={desktop.props.srcSet}
        sizes={responsiveSizes.desktop}
      />
      <source
        media={TABLET_MIN}
        srcSet={tablet.props.srcSet}
        sizes={responsiveSizes.tablet}
      />
      <img {...mobile.props} alt={image.alt} />
    </picture>
  );
}
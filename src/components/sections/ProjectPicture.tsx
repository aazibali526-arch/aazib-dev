import { getImageProps } from "next/image";
import Image from "next/image";
import type { ProjectImage as ProjectDataImage } from "@/data/projects";
import type { ProjectImage as LegacyProjectImage } from "@/data/content";

const DESKTOP_MIN = "(min-width: 1025px)";
const TABLET_MIN = "(min-width: 768px)";
const desktopSizes = "40vw";
const tabletSizes = "50vw";
const mobileSizes = "100vw";

type ProjectPictureImage = ProjectDataImage | LegacyProjectImage;

export function ProjectPicture({ image }: { image: ProjectPictureImage }) {
  if (!("desktop" in image)) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
    );
  }

  const shared = { alt: image.alt, fill: true, className: "object-cover" } as const;
  const desktop = getImageProps({ ...shared, src: image.desktop, sizes: desktopSizes });
  const tablet = getImageProps({ ...shared, src: image.tablet, sizes: tabletSizes });
  const mobile = getImageProps({ ...shared, src: image.mobile, sizes: mobileSizes });

  return (
    <picture>
      <source
        media={DESKTOP_MIN}
        srcSet={desktop.props.srcSet}
        sizes={desktopSizes}
      />
      <source
        media={TABLET_MIN}
        srcSet={tablet.props.srcSet}
        sizes={tabletSizes}
      />
      <img {...mobile.props} alt={image.alt} />
    </picture>
  );
}
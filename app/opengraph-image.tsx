import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/hosts";
import { socialImage, socialImageSize } from "@/lib/social-image";

// For every page without an image of its own, the docs included
export const alt = `TernSecure: ${SITE_TITLE}`;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return socialImage({ title: SITE_TITLE, text: SITE_DESCRIPTION });
}

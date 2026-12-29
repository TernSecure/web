import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { socialImage, socialImageSize } from "@/lib/social-image";

export const alt = "A TernSecure service: its name, status, and what it does";
export const size = socialImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  return socialImage({
    title: product.fullName,
    text: product.summary,
    status: product.available ? "Beta" : "Coming soon",
    icon: product.icon,
  });
}

import { getProduct, type ProductSlug } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * The icon of a service in its color, from `lib/products.ts`. It is always next
 * to the name of the service, so screen readers skip it.
 */
export function ServiceIcon({
  service,
  className,
}: {
  service: ProductSlug;
  className?: string;
}) {
  const product = getProduct(service);
  if (!product) return null;

  const { icon: Icon, color } = product;
  return <Icon aria-hidden="true" className={cn("size-5", color, className)} />;
}

import { ServiceCard } from "@/components/service-card";
import { products } from "@/lib/products";

export function ServicesSection() {
  return (
    <section aria-labelledby="services" className="pb-16 md:pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="services" className="sr-only">
          Services
        </h2>
        <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {products.map((product) => (
            <li key={product.slug}>
              <ServiceCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

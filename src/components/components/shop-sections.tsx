import { Heart } from "lucide-react";
import { categories, inr, products, type Product } from "@/data/catalog";

export function CategoryStrip() {
  return (
    <section aria-labelledby="cat-heading" className="mx-auto max-w-7xl px-4 py-14">
      <h2 id="cat-heading" className="sr-only">
        Shop by category
      </h2>
      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {categories.map((c) => (
          <li key={c.label}>
            <button
              type="button"
              className="group w-full rounded-xl border border-border bg-card p-4 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="mx-auto block size-12 rounded-full bg-accent transition-colors group-hover:bg-gold" />
              <span className="mt-3 block text-sm font-semibold text-foreground">
                {c.label}
              </span>
              <span className="mt-0.5 block text-[11px] text-muted-foreground">
                {c.blurb}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const off = product.mrp
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  return (
    <article className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-lift">
      <div className="relative overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={`${product.name} — ${product.collection} watch`}
          loading="lazy"
          width={800}
          height={800}
          className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.tag && (
          <span className="eyebrow absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-ink-foreground">
            {product.tag}
          </span>
        )}
        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 rounded-full bg-card/90 p-2 text-muted-foreground transition-colors hover:text-sale"
        >
          <Heart className="size-4" />
        </button>
      </div>
      <div className="p-4">
        <p className="eyebrow text-muted-foreground">{product.collection}</p>
        <h3 className="mt-1 text-base font-semibold text-foreground">
          {product.name}
        </h3>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-foreground">
            {inr(product.price)}
          </span>
          {product.mrp && (
            <>
              <span className="text-sm text-muted-foreground line-through">
                {inr(product.mrp)}
              </span>
              <span className="text-xs font-semibold text-sale">{off}% off</span>
            </>
          )}
        </p>
      </div>
    </article>
  );
}

export function ProductGrid() {
  return (
    <section aria-labelledby="best-heading" className="mx-auto max-w-7xl px-4 pb-16">
      <div className="mb-8 text-center">
        <p className="eyebrow text-gold">Handpicked</p>
        <h2 id="best-heading" className="mt-2 text-4xl font-light">
          Bestsellers this season
        </h2>
        <span className="gold-rule mx-auto mt-4 block h-px w-32" />
      </div>
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

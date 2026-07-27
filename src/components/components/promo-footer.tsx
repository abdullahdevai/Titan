import { Truck, ShieldCheck, RefreshCcw, Store } from "lucide-react";

const perks = [
  { icon: Truck, title: "Free shipping", copy: "On every order, pan-India" },
  { icon: ShieldCheck, title: "2-year warranty", copy: "Authorised service care" },
  { icon: RefreshCcw, title: "30-day returns", copy: "No-questions exchange" },
  { icon: Store, title: "900+ stores", copy: "Try before you buy" },
];

export function PromoBand() {
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="eyebrow text-gold">The Edge Collection</p>
          <h2 className="mt-3 text-4xl font-light leading-tight sm:text-5xl">
            The world&apos;s slimmest
            <span className="block italic text-gold">ceramic watch</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed opacity-75">
            3.5mm of engineered restraint. Sapphire crystal, ceramic case and a
            movement built to disappear on the wrist.
          </p>
          <button
            type="button"
            className="mt-7 rounded-full border border-gold px-7 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-gold-foreground"
          >
            Explore Edge
          </button>
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-ink-foreground/15">
          {perks.map(({ icon: Icon, title, copy }) => (
            <div key={title} className="bg-ink p-6">
              <Icon className="size-5 text-gold" />
              <dt className="mt-3 text-sm font-semibold">{title}</dt>
              <dd className="mt-1 text-xs opacity-70">{copy}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const footerCols = [
  {
    title: "Shop",
    links: ["Men", "Women", "Smart watches", "Premium", "Clocks", "Sale"],
  },
  {
    title: "Help",
    links: ["Track order", "Shipping", "Returns", "Warranty", "Store locator"],
  },
  {
    title: "Company",
    links: ["About Titan", "Careers", "Press", "Sustainability", "Investors"],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <span className="font-display text-xl font-semibold tracking-[0.35em]">
            TITAN
          </span>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Crafting time since 1984. Watches, wearables and eyewear made in
            India for the world.
          </p>
          <form
            className="mt-5 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              aria-label="Email address"
              className="h-10 w-full rounded-full border border-border bg-card px-4 text-sm outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Join
            </button>
          </form>
        </div>
        {footerCols.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="eyebrow text-foreground">{col.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l}>
                  <button
                    type="button"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Titan-inspired demo storefront. Built
        for demonstration purposes.
      </div>
    </footer>
  );
}

import { useState } from "react";
import { Search, User, Heart, ShoppingBag, Package, Menu, X, MapPin } from "lucide-react";
import { navItems } from "@/data/catalog";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur">
      <div className="bg-ink text-ink-foreground">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-[11px] tracking-wide opacity-90">
          Flat 10% cashback up to &#8377;500 on select payments &middot; Free
          shipping &amp; 30-day returns &middot; T&amp;C apply
        </p>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-foreground transition-colors hover:bg-muted lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <a href="/" className="shrink-0">
          <span className="font-display text-2xl font-semibold tracking-[0.35em] text-foreground">
            TITAN
          </span>
        </a>

        <div className="relative hidden flex-1 md:block">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search for Raga, Edge, smart watches..."
            aria-label="Search products"
            className="h-11 w-full rounded-full border border-border bg-secondary/60 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-gold focus:bg-card"
          />
        </div>

        <nav aria-label="Account" className="ml-auto flex items-center gap-1">
          {[
            { icon: User, label: "Account" },
            { icon: Heart, label: "Wishlist" },
            { icon: ShoppingBag, label: "Cart" },
            { icon: Package, label: "Track" },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex flex-col items-center gap-1 rounded-md px-3 py-1.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon className="size-5" />
              <span className="hidden sm:block">{label}</span>
            </button>
          ))}
        </nav>
      </div>

      <nav
        aria-label="Primary"
        className="hidden border-t border-border lg:block"
      >
        <ul className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-4">
          {navItems.map((item) => (
            <li key={item}>
              <button
                type="button"
                className="eyebrow relative py-3.5 text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:scale-x-0 after:bg-gold after:transition-transform hover:text-foreground hover:after:scale-x-100"
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <nav aria-label="Mobile" className="border-t border-border lg:hidden">
          <ul className="mx-auto max-w-7xl px-4 py-2">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="w-full border-b border-border py-3 text-left text-sm text-foreground last:border-0"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="flex items-center justify-center gap-2 border-t border-border bg-secondary/50 py-2 text-xs text-muted-foreground">
        <MapPin className="size-3.5 text-gold" />
        Check availability by location
      </div>
    </header>
  );
}

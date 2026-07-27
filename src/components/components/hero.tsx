import { useState } from "react";
import heroImg from "@/assets/hero-raga.jpg";
import { collectionTabs } from "@/data/catalog";

export function Hero() {
  const [active, setActive] = useState<string>(collectionTabs[0]);

  return (
    <section aria-label="Featured collection">
      <div className="relative isolate overflow-hidden bg-ink">
        <img
          src={heroImg}
          alt="Rose gold Raga wristwatch against a golden city skyline at dusk"
          width={1920}
          height={1008}
          className="h-[62vh] min-h-[420px] w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-xl text-ink-foreground">
              <p className="eyebrow text-gold">Raga by Titan</p>
              <h1 className="mt-4 text-5xl leading-[1.05] font-light sm:text-6xl lg:text-7xl">
                Paris,
                <span className="block italic text-gold">with love</span>
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed opacity-80">
                A new chapter of quiet luxury — mother-of-pearl dials, hand-set
                stones and mesh in rose gold.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-gold-foreground transition-transform hover:-translate-y-0.5"
                >
                  Shop the collection
                </button>
                <button
                  type="button"
                  className="rounded-full border border-ink-foreground/40 px-7 py-3 text-sm font-semibold text-ink-foreground transition-colors hover:bg-ink-foreground/10"
                >
                  Watch the film
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-border bg-card">
        <ul className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-1">
          {collectionTabs.map((tab) => (
            <li key={tab}>
              <button
                type="button"
                onClick={() => setActive(tab)}
                aria-pressed={active === tab}
                className={`whitespace-nowrap border-b-2 px-1 py-3 text-sm transition-colors ${
                  active === tab
                    ? "border-gold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

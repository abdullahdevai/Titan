import { SiteHeader } from "@/components/components/site-header";
import { Hero } from "@/components/components/hero";
import { CategoryStrip, ProductGrid } from "@/components/components/shop-sections";
import { PromoBand, SiteFooter } from "@/components/components/promo-footer";

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <CategoryStrip />
        <ProductGrid />
        <PromoBand />
      </main>
      <SiteFooter />
    </>
  );
}

export default App;

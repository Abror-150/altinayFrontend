import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout, Ornament } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";
import { products } from "@/lib/products";
import heroImg from "@/assets/hero-carpet.jpg";
import aboutImg from "@/assets/about-craft.jpg";
import { Award, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const featured = products.slice(0, 3);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:gap-8 md:py-28 md:items-center">
          <div className="order-2 md:order-1">
            <Ornament>{t("hero.eyebrow")}</Ornament>
            <h1 className="mt-6 whitespace-pre-line font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">{t("hero.subtitle")}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
              >
                {t("hero.ctaShop")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {t("hero.ctaStory")}
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-2xl bg-gradient-to-br from-saffron/30 via-transparent to-terracotta/20 blur-2xl" />
              <img
                src={heroImg}
                alt="Traditional Uzbek handwoven carpet"
                width={1600}
                height={1200}
                className="relative aspect-[4/5] w-full rounded-md object-cover shadow-2xl shadow-foreground/20 md:aspect-square"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Ornament>{t("section.featured.sub")}</Ornament>
              <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
                {t("section.featured")}
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 text-sm uppercase tracking-wider text-primary hover:gap-3 transition-all"
            >
              {t("section.viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="border-t border-border/60 bg-secondary/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <img
            src={aboutImg}
            alt="Master craftswoman at the loom"
            loading="lazy"
            width={1400}
            height={1000}
            className="aspect-[4/3] w-full rounded-md object-cover shadow-xl"
          />
          <div>
            <Ornament>Since 2012</Ornament>
            <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
              {t("section.about")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t("about.body1")}</p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-wider text-primary hover:gap-3 transition-all"
            >
              {t("hero.ctaStory")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS PREVIEW */}
      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <Ornament>{t("section.achievements")}</Ornament>
            <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
              Honored & Recognized
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {(["ach.1", "ach.2", "ach.3"] as const).map((k) => (
              <div
                key={k}
                className="rounded-md border border-border bg-card p-8 text-center transition-all hover:border-saffron hover:shadow-lg"
              >
                <Award className="mx-auto h-8 w-8 text-saffron" />
                <h3 className="mt-4 font-display text-xl text-foreground">{t(`${k}.title`)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(`${k}.desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-foreground text-background">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl">
            Bring a piece of Uzbekistan home.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-background/70">
            Each carpet and felt piece is handmade and one-of-a-kind. We ship worldwide.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-saffron px-8 py-4 text-sm font-medium uppercase tracking-wider text-foreground transition-transform hover:scale-105"
          >
            {t("hero.ctaShop")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}

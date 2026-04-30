import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, Ornament } from "@/components/Layout";
import { ProductCard } from "@/components/ProductCard";
import { useI18n } from "@/lib/i18n";
import { products, type ProductCategory } from "@/lib/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Collection — Ayol Atelier" },
      {
        name: "description",
        content: "Browse our collection of handmade Uzbek carpets and felt pieces.",
      },
      { property: "og:title", content: "Collection — Ayol Atelier" },
      {
        property: "og:description",
        content: "Browse our collection of handmade Uzbek carpets and felt pieces.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<"all" | ProductCategory>("all");

  const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);

  const tabs: { key: "all" | ProductCategory; labelKey: string }[] = [
    { key: "all", labelKey: "filter.all" },
    { key: "carpet", labelKey: "filter.carpet" },
    { key: "felt", labelKey: "filter.felt" },
  ];

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="text-center">
          <Ornament>{t("products.subtitle")}</Ornament>
          <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
            {t("products.title")}
          </h1>
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={cn(
                "rounded-full px-5 py-2 text-sm uppercase tracking-wider transition-colors",
                filter === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary",
              )}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Layout>
  );
}

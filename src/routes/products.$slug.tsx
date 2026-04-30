import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, Ornament } from "@/components/Layout";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { getProduct } from "@/lib/products";
import { Minus, Plus, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Product — Ayol Atelier" }] };
    return {
      meta: [
        { title: `${p.name.en} — Ayol Atelier` },
        { name: "description", content: p.shortDesc.en },
        { property: "og:title", content: `${p.name.en} — Ayol Atelier` },
        { property: "og:description", content: p.shortDesc.en },
        { property: "og:image", content: p.image },
        { name: "twitter:image", content: p.image },
      ],
    };
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <Layout>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-display text-3xl">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-primary underline">
          Back to collection
        </Link>
      </div>
    </Layout>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { t, lang } = useI18n();
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  const total = product.price * qty;

  const handleAdd = () => {
    addItem(product.id, qty);
    toast.success(`${product.name[lang]} × ${qty} → ${t("nav.cart")}`);
  };

  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-6 py-12">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("product.back")}
        </Link>

        <div className="mt-8 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <div className="overflow-hidden rounded-md bg-secondary shadow-xl">
              <img
                src={product.image}
                alt={product.name[lang]}
                width={1024}
                height={1024}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <Ornament>
              {product.category === "carpet" ? t("filter.carpet") : t("filter.felt")}
            </Ornament>
            <h1 className="mt-4 font-display text-4xl text-foreground md:text-5xl">
              {product.name[lang]}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">{product.longDesc[lang]}</p>

            <div className="mt-8 space-y-4 border-t border-b border-border py-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-primary">
                  {t("product.materials")}
                </div>
                <div className="mt-1 text-sm text-foreground">{product.materials[lang]}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-primary">
                  {t("product.process")}
                </div>
                <div className="mt-1 text-sm text-foreground">{product.process[lang]}</div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {t("product.total")}
                </div>
                <div className="mt-1 font-display text-4xl text-primary">${total.toFixed(2)}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 text-xs uppercase tracking-wider text-muted-foreground">
                  {t("product.quantity")}
                </span>
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary"
                  aria-label="Decrease"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-xl">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border hover:border-primary hover:text-primary"
                  aria-label="Increase"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAdd}
              className="mt-8 w-full rounded-md bg-primary py-4 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              {t("product.addToCart")}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}

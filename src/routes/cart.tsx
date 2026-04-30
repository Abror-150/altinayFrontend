import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, Ornament } from "@/components/Layout";
import { OrderModal } from "@/components/OrderModal";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { products } from "@/lib/products";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Cart — Ayol Atelier" },
      { name: "description", content: "Your selected handmade pieces." },
      { property: "og:title", content: "Cart — Ayol Atelier" },
      { property: "og:description", content: "Your selected handmade pieces." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { t, lang } = useI18n();
  const { items, updateQuantity, removeItem } = useCart();
  const [orderOpen, setOrderOpen] = useState(false);

  const detailed = items
    .map((i) => {
      const p = products.find((p) => p.id === i.productId);
      return p ? { product: p, quantity: i.quantity } : null;
    })
    .filter((x): x is { product: (typeof products)[number]; quantity: number } => x !== null);

  const total = detailed.reduce((s, i) => s + i.product.price * i.quantity, 0);

  return (
    <Layout>
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="text-center">
          <Ornament>Savatcha</Ornament>
          <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
            {t("cart.title")}
          </h1>
        </div>

        {detailed.length === 0 ? (
          <div className="mx-auto mt-16 max-w-md text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground/40" />
            <p className="mt-6 text-lg text-muted-foreground">{t("cart.empty")}</p>
            <Link
              to="/products"
              className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm uppercase tracking-wider text-primary-foreground hover:bg-primary/90"
            >
              {t("cart.continue")}
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              {detailed.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 rounded-md border border-border bg-card p-4"
                >
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="block h-24 w-24 shrink-0 overflow-hidden rounded bg-secondary sm:h-32 sm:w-32"
                  >
                    <img
                      src={product.image}
                      alt={product.name[lang]}
                      width={200}
                      height={200}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        to="/products/$slug"
                        params={{ slug: product.slug }}
                        className="font-display text-lg text-foreground hover:text-primary"
                      >
                        {product.name[lang]}
                      </Link>
                      <div className="text-sm text-muted-foreground">${product.price} each</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:border-primary"
                          aria-label="Decrease"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:border-primary"
                          aria-label="Increase"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-display text-xl text-primary">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-muted-foreground hover:text-destructive"
                          aria-label={t("cart.remove")}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-md border border-border bg-card p-6 md:sticky md:top-24">
              <div className="space-y-3 border-b border-border pb-4">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{t("cart.subtotal")}</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-4 flex justify-between">
                <span className="text-sm uppercase tracking-wider text-foreground">
                  {t("cart.total")}
                </span>
                <span className="font-display text-3xl text-primary">${total.toFixed(2)}</span>
              </div>
              <button
                onClick={() => setOrderOpen(true)}
                className="mt-6 w-full rounded-md bg-primary py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
              >
                {t("cart.checkout")}
              </button>
              <Link
                to="/products"
                className="mt-3 block text-center text-xs uppercase tracking-wider text-muted-foreground hover:text-primary"
              >
                {t("cart.continue")}
              </Link>
            </aside>
          </div>
        )}
      </section>
      <OrderModal open={orderOpen} onClose={() => setOrderOpen(false)} />
    </Layout>
  );
}

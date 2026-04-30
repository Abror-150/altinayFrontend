import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { t, lang } = useI18n();
  const { addItem } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id, 1);
    toast.success(`${product.name[lang]} → ${t("nav.cart")}`);
  };

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col overflow-hidden rounded-md border border-border/60 bg-card transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          width={1024}
          height={1024}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] uppercase tracking-wider text-primary">
          {product.category === "carpet" ? t("filter.carpet") : t("filter.felt")}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-foreground">{product.name[lang]}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.shortDesc[lang]}</p>
        <div className="mt-4 flex items-end justify-between">
          <div className="font-display text-2xl text-primary">${product.price}</div>
          <button
            onClick={handleAdd}
            className="rounded-full border border-primary/30 px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            {t("product.addToCart")}
          </button>
        </div>
      </div>
    </Link>
  );
}

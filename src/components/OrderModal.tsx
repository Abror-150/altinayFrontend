import { useState } from "react";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { products } from "@/lib/products";
import { placeOrder } from "@/server/orders.functions";
import { toast } from "sonner";
import { X } from "lucide-react";

export function OrderModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useI18n();
  const { items, clear } = useCart();
  const placeOrderFn = useServerFn(placeOrder);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [oferta, setOferta] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const detailedItems = items
    .map((i) => {
      const p = products.find((p) => p.id === i.productId);
      return p ? { product: p, quantity: i.quantity } : null;
    })
    .filter((x): x is { product: (typeof products)[number]; quantity: number } => x !== null);

  const total = detailedItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

  if (!open) return null;

  const validate = () => {
    const e: Record<string, string> = {};
    if (fullName.trim().length < 2) e.fullName = t("v.nameMin");
    if (phone.trim().length < 5) e.phone = t("v.phoneMin");
    if (address.trim().length < 3) e.address = t("v.addressMin");
    if (!oferta) e.oferta = t("v.oferta");
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    if (detailedItems.length === 0) return;

    setSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        totalPrice: total,
        items: detailedItems.map((i) => ({
          productId: i.product.id,
          name: i.product.name.en,
          quantity: i.quantity,
          price: i.product.price,
        })),
      };
      // Validate client-side too
      z.object({
        fullName: z.string().min(2),
        phone: z.string().min(5),
        address: z.string().min(3),
      }).parse(payload);

      const res = await placeOrderFn({ data: payload });
      if (res.success) {
        toast.success(t("order.success"));
        clear();
        onClose();
        setFullName("");
        setPhone("");
        setAddress("");
        setOferta(false);
      } else {
        toast.error(res.error ?? t("order.error"));
      }
    } catch (err) {
      console.error(err);
      toast.error(t("order.error"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full max-w-lg rounded-t-2xl bg-background shadow-2xl sm:rounded-2xl">
        <div className="flex items-start justify-between border-b border-border px-6 py-5">
          <div>
            <h2 className="font-display text-2xl text-foreground">{t("order.title")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("order.subtitle")}</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("order.fullName")}
            </label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              maxLength={100}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
            {errors.fullName && <p className="mt-1 text-xs text-destructive">{errors.fullName}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("order.phone")}
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={30}
              placeholder="+998 ..."
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
            {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("order.address")}
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              maxLength={500}
              rows={3}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
            {errors.address && <p className="mt-1 text-xs text-destructive">{errors.address}</p>}
          </div>

          <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={oferta}
              onChange={(e) => setOferta(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-primary"
            />
            <span>{t("order.oferta")}</span>
          </label>
          {errors.oferta && <p className="-mt-2 text-xs text-destructive">{errors.oferta}</p>}

          <div className="flex items-center justify-between rounded-md border border-border bg-secondary/50 px-4 py-3">
            <span className="text-sm uppercase tracking-wider text-muted-foreground">
              {t("product.total")}
            </span>
            <span className="font-display text-2xl text-primary">${total.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            disabled={submitting || detailedItems.length === 0}
            className="w-full rounded-md bg-primary py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {submitting ? t("order.submitting") : t("order.submit")}
          </button>
        </form>
      </div>
    </div>
  );
}

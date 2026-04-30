import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

export function Header() {
  const { t, lang, setLang } = useI18n();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", key: "nav.home" as const },
    { to: "/products", key: "nav.products" as const },
    { to: "/about", key: "nav.about" as const },
    { to: "/achievements", key: "nav.achievements" as const },
    { to: "/contact", key: "nav.contact" as const },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl font-semibold tracking-tight text-primary">
            Ayol
          </span>
          <span className="hidden text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">
            · Atelier
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm tracking-wide text-foreground/75 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-medium" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setLang("en")}
              className={cn(
                "px-1.5 py-0.5 transition-colors",
                lang === "en" ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground",
              )}
            >
              EN
            </button>
            <span className="text-muted-foreground">/</span>
            <button
              onClick={() => setLang("uz")}
              className={cn(
                "px-1.5 py-0.5 transition-colors",
                lang === "uz" ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground",
              )}
            >
              UZ
            </button>
          </div>

          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center rounded-full p-2 text-foreground hover:bg-secondary"
            aria-label={t("nav.cart")}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>

          <button
            className="rounded p-1 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-foreground/80 hover:text-primary"
                activeProps={{ className: "text-primary font-medium" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {t(l.key)}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="font-display text-2xl text-primary">Ayol Atelier</div>
            <p className="mt-2 text-sm italic text-muted-foreground">{t("footer.tagline")}</p>
          </div>
          <div className="text-sm text-muted-foreground">
            <div className="mb-2 font-semibold uppercase tracking-wider text-foreground">
              {t("contact.address")}
            </div>
            Fergana Valley, Uzbekistan<br />
            +998 90 123 45 67<br />
            hello@ayol-atelier.uz
          </div>
          <div className="text-sm text-muted-foreground">
            <div className="mb-2 font-semibold uppercase tracking-wider text-foreground">
              {t("contact.hours")}
            </div>
            {t("contact.hoursValue")}
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Ayol Atelier · {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col paper">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function Ornament({ children }: { children: React.ReactNode }) {
  return <span className="ornament">{children}</span>;
}

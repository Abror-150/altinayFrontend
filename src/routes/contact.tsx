import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layout, Ornament } from "@/components/Layout";
import { useI18n } from "@/lib/i18n";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ayol Atelier" },
      { name: "description", content: "Get in touch with our atelier in the Fergana Valley." },
      { property: "og:title", content: "Contact — Ayol Atelier" },
      { property: "og:description", content: "Get in touch with our atelier." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !email.includes("@") || message.trim().length < 5) {
      toast.error("Please fill in all fields correctly.");
      return;
    }
    toast.success(t("contact.sent"));
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Ornament>{t("contact.subtitle")}</Ornament>
        <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
          {t("contact.title")}
        </h1>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 md:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          {[
            { icon: MapPin, label: t("contact.address"), value: "Fergana Valley, Uzbekistan" },
            { icon: Phone, label: "Phone", value: "+998 90 123 45 67" },
            { icon: Mail, label: "Email", value: "hello@ayol-atelier.uz" },
            { icon: Clock, label: t("contact.hours"), value: t("contact.hoursValue") },
          ].map((row) => (
            <div key={row.label} className="flex gap-4 rounded-md border border-border bg-card p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <row.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {row.label}
                </div>
                <div className="mt-1 text-foreground">{row.value}</div>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-md border border-border bg-card p-8"
        >
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("contact.name")}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={100}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("contact.email")}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={150}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-wider text-muted-foreground">
              {t("contact.message")}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              maxLength={1000}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-primary py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t("contact.send")}
          </button>
        </form>
      </section>
    </Layout>
  );
}

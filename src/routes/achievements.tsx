import { createFileRoute } from "@tanstack/react-router";
import { Layout, Ornament } from "@/components/Layout";
import { useI18n } from "@/lib/i18n";
import { Award, Star, Globe } from "lucide-react";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — Ayol Atelier" },
      {
        name: "description",
        content: "Mo'tabar Ayol, Mehnat Faxriysi, and other honors recognizing our craftsmanship.",
      },
      { property: "og:title", content: "Achievements — Ayol Atelier" },
      {
        property: "og:description",
        content: "Mo'tabar Ayol, Mehnat Faxriysi, and other honors.",
      },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const { t } = useI18n();

  const items = [
    { icon: Award, key: "ach.1", year: "2018" },
    { icon: Star, key: "ach.2", year: "2021" },
    { icon: Globe, key: "ach.3", year: "2024" },
  ] as const;

  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Ornament>{t("section.achievements")}</Ornament>
        <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
          Honored & Recognized
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          A decade of devotion to traditional craft, recognized by community and country.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="space-y-6">
          {items.map(({ icon: Icon, key, year }) => (
            <div
              key={key}
              className="group flex flex-col gap-6 rounded-md border border-border bg-card p-8 transition-all hover:border-saffron hover:shadow-xl md:flex-row md:items-center"
            >
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-saffron transition-transform group-hover:scale-110">
                <Icon className="h-9 w-9" />
              </div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-wider text-primary">{year}</div>
                <h2 className="mt-1 font-display text-3xl text-foreground">{t(`${key}.title`)}</h2>
                <p className="mt-2 text-muted-foreground">{t(`${key}.desc`)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

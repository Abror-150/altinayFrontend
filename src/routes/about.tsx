import { createFileRoute } from "@tanstack/react-router";
import { Layout, Ornament } from "@/components/Layout";
import { useI18n } from "@/lib/i18n";
import aboutImg from "@/assets/about-craft.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Ayol Atelier" },
      {
        name: "description",
        content:
          "Since 2012, Ayol Atelier has crafted handmade Uzbek carpets and felt pieces, preserving Fergana Valley weaving traditions.",
      },
      { property: "og:title", content: "Our Story — Ayol Atelier" },
      {
        property: "og:description",
        content:
          "Since 2012, Ayol Atelier has crafted handmade Uzbek carpets and felt pieces.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  return (
    <Layout>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <Ornament>Since 2012</Ornament>
        <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
          {t("section.about")}
        </h1>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-12">
        <img
          src={aboutImg}
          alt="Master craftswoman weaving"
          loading="lazy"
          width={1400}
          height={1000}
          className="aspect-[16/9] w-full rounded-md object-cover shadow-2xl"
        />
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-8 text-lg leading-relaxed text-foreground/85">
          <p>{t("about.body1")}</p>
          <p>{t("about.body2")}</p>
        </div>

        <div className="mt-16 grid gap-8 border-t border-border pt-12 md:grid-cols-3">
          <div>
            <div className="font-display text-5xl text-primary">12+</div>
            <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
              Years of Craft
            </div>
          </div>
          <div>
            <div className="font-display text-5xl text-primary">100%</div>
            <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
              Natural Materials
            </div>
          </div>
          <div>
            <div className="font-display text-5xl text-primary">25+</div>
            <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">
              Master Weavers
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

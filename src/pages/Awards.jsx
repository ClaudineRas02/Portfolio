import { useLanguage } from "../i18n/languageContext";
import { ArrowDown } from "lucide-react";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import { awards } from "../data/awards";

export default function Awards() {
  const { t, tr } = useLanguage();
  return (
    <section
      id="awards"
      className="snap-start min-h-screen scroll-mt-24 bg-page px-6 pb-16 pt-24 text-fg"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal
          as="h2"
          className="about-title-sour-gummy text-center text-5xl text-accent md:text-6xl"
        >
          {t.awards.title}
        </Reveal>

        <div className="relative mx-auto mt-14 w-full max-w-5xl">
          <div className="absolute bottom-5 left-24 top-0 w-px bg-line-strong md:left-30" />
          <ArrowDown
            className="absolute bottom-0 left-24 -translate-x-1/2 text-muted md:left-30"
            size={18}
          />

          <div className="space-y-10">
            {awards.map(({ icon: Icon, ...award }, index) => (
              <Reveal
                key={award.id}
                delay={index * 100}
                className="grid grid-cols-[68px_52px_minmax(0,1fr)] items-start gap-x-3 md:grid-cols-[108px_52px_minmax(0,1fr)] md:gap-x-5"
              >
                <div className="pt-3 text-right">
                  <span className="about-title-sour-gummy text-2xl text-highlight sm:text-3xl md:text-4xl">
                    {award.year}
                  </span>
                </div>

                <div className="flex justify-center pt-5">
                  <span className="h-4 w-4 rounded-full border border-faint bg-highlight" />
                </div>

                <Card
                  icon={<Icon size={22} />}
                  title={tr(award.title)}
                  description={tr(award.description)}
                  className="w-full max-w-1450 border-line-strong bg-panel"
                  descriptionClassName="text-fg-soft"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

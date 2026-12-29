import { useLanguage } from "../i18n/languageContext";
import Card from "../components/Card";
import Reveal from "../components/Reveal";
import experiences from "../data/experiences";

export default function Experience() {
  const { t, tr } = useLanguage();
  return (
    <section
      id="experience"
      className="snap-start min-h-screen scroll-mt-24 bg-page px-6 pb-16 pt-24 text-fg"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal
          as="h2"
          className="about-title-sour-gummy text-center text-5xl text-accent md:text-6xl"
        >
          {t.experience.title}
        </Reveal>

        <div className="mt-12 space-y-8">
          {experiences.map((experience, index) => (
            <Reveal key={experience.id} delay={index * 100}>
              <Card
                icon={<experience.icon size={22} />}
                title={tr(experience.role)}
                description={tr(experience.summary)}
                className="mx-auto w-full max-w-4xl border-line-strong bg-panel p-8"
                descriptionClassName="mt-1 text-lg leading-9 text-fg-soft"
              >
                <div className="w-full">
                  <p className="text-base font-semibold text-accent">{tr(experience.company)}</p>
                  <p className="text-sm text-fg-secondary">{tr(experience.period)}</p>
                </div>

                {experience.highlights.map((item) => (
                  <div
                    key={`${experience.id}-${tr(item.title)}`}
                    className="w-full max-w-60 rounded-xl border border-line-strong bg-tile px-4 py-3 text-left sm:w-[calc(50%-0.75rem)] sm:max-w-55 lg:w-[calc(33.333%-0.9rem)] lg:max-w-52.5"
                  >
                 
                    <div>
                      <p className="text-sm font-semibold text-fg">{tr(item.title)}</p>
                      <p className="text-xs text-fg-secondary">{tr(item.subtitle)}</p>
                    </div>
                  </div>
                ))}
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

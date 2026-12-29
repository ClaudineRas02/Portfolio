import { useLanguage } from "../i18n/languageContext";
import { UserRound } from "lucide-react";
import Card from "../components/Card";
import Icons from "../components/Icons";
import RichText from "../components/RichText";
import Reveal from "../components/Reveal";
import mePic from "../assets/mePic.png";
import { socialIcons } from "../data/socials";

export default function About() {
  const { t } = useLanguage();
  return (
    <section
      id="about"
      className="snap-start min-h-screen scroll-mt-24 bg-page text-fg px-6 pt-24 md:pt-28 pb-6"
    >
      <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-6 md:gap-8 items-start">
        <Reveal className="flex flex-col items-center justify-end gap-3 py-2">
          <div className="flex w-full max-w-sm items-end justify-center overflow-visible bg-transparent sm:max-w-md md:max-w-lg">
            <img
              src={mePic}
              alt={t.about.portraitAlt}
              loading="lazy"
              decoding="async"
              className="h-auto w-auto max-w-full max-h-[36rem] object-contain sm:max-h-[42rem] md:max-h-[47rem] lg:max-h-[50rem]"
            />
          </div>

          <Icons icons={socialIcons} />
        </Reveal>

        <div className="flex flex-col pt-2 md:pt-4">
          <Reveal
            as="h2"
            className="about-title-sour-gummy mb-4 md:mb-5 text-4xl md:text-5xl text-accent"
          >
            {t.about.title}
          </Reveal>
          <Reveal delay={120}>
            <Card
              descriptionClassName="whitespace-pre-line text-base md:text-lg leading-8 text-fg-secondary"
              icon={<UserRound />}
              title={t.about.cardTitle}
              description={<RichText text={t.about.bio} />}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

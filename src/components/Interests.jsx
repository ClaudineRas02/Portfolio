import { useLanguage } from "../i18n/languageContext";
import Card from "./Card";
import Reveal from "./Reveal";
import { interests } from "../data/skills";

export default function Interests() {
  const { t, tr } = useLanguage();
  return (
    <section className="bg-page py-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        <Reveal
          as="h2"
          className="about-title-sour-gummy text-3xl md:text-4xl text-accent text-center mb-12"
        >
          {t.skills.interestsTitle}
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {interests.map((interest, index) => (
            <Reveal key={interest.id} delay={(index + 1) * 80}>
              <Card
                icon={<interest.icon />}
                title={tr(interest.title)}
                description={tr(interest.description)}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

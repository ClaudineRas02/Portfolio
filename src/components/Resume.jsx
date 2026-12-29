import { useLanguage } from "../i18n/languageContext";
import Card from "./Card";
import Reveal from "./Reveal";
import { Brain, HeartPulse } from "lucide-react";

export default function Resume() {
  const { t } = useLanguage();
  return (
    <section className="bg-page text-fg pt-6 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* My interests in tech and my passion to teach and mentor*/}
          <Reveal delay={360}>
            <Card
              icon={<Brain />}
              title={t.resume.curiosityTitle}
              description={t.resume.curiosity}
            />
          </Reveal>

          <Reveal delay={480}>
            <Card
              icon={<HeartPulse />}
              title={t.resume.sharingTitle}
              description={t.resume.sharing}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

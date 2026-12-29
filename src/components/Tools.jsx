import Card from "./Card";
import Reveal from "./Reveal";
import { skillGroups as tools } from "../data/skills";

export default function Tools() {
  return (
    <section className="bg-page text-fg pt-0 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal
          as="h2"
          className="about-title-sour-gummy text-3xl md:text-4xl text-accent text-center mb-12"
        >
          Outils & technologies
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {tools.map((tool, index) => (
            <Reveal key={tool.title} delay={index * 90}>
              <Card
                icon={<tool.icon />}
                title={
                  <span className="about-title-sour-gummy text-fg">
                    {tool.title}
                  </span>
                }
                description={tool.description}
                descriptionClassName="text-fg-secondary"
              >
                {tool.chips.map((chip) => (
                  <span
                    key={chip}
                    className="text-xs text-fg-secondary bg-chip border border-line-strong px-3 py-1 rounded-lg transition-colors duration-200 hover:border-accent/40 hover:text-fg"
                  >
                    {chip}
                  </span>
                ))}
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

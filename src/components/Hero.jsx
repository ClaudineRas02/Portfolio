import Reveal from "./Reveal";

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-32 pb-10 bg-page text-fg px-4">
      <Reveal as="p" className="text-sm sm:text-base text-muted mb-2">
        Bonjour, je suis
      </Reveal>

      <Reveal
        as="h1"
        delay={120}
        className="about-title-sour-gummy text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-accent mb-4 leading-tight"
      >
        RASAMIMANANA Feno Hanitra Claudine
      </Reveal>

      <Reveal
        as="h2"
        delay={240}
        className="text-lg sm:text-xl md:text-2xl text-fg-secondary mb-8"
      >
        Apprentie Testeuse QA & Ingénieur DevOps | Développeuse Backend
      </Reveal>
    </section>
  );
};

export default Hero;

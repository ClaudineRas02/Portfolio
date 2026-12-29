import { useLanguage } from "../i18n/languageContext";
import { useEffect, useState } from "react";
import { ExternalLink, Info, Lock, X } from "lucide-react";
import ProjectCover from "../components/ProjectCover";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";

export default function Projects() {
  const { t, tr } = useLanguage();
  const [selectedProject, setSelectedProject] = useState(null);
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);

  const openProject = (project) => {
    setShowPrivacyNote(false);
    setSelectedProject(project);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section
        id="projects"
        className="snap-start min-h-screen scroll-mt-24 bg-page px-6 pb-12 pt-24 text-fg"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal
            as="h2"
            className="about-title-sour-gummy mb-10 text-center text-4xl text-accent md:text-5xl"
          >
            {t.projects.title}
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90} className="h-full">
                <article className="group flex h-full w-full flex-col overflow-hidden rounded-[1.6rem] border border-line-strong bg-transparent text-fg">
                  <div className="relative overflow-hidden">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={tr(project.alt)}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[1.28] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <ProjectCover
                        project={project}
                        className="aspect-[1.28] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    )}

                    <button
                      type="button"
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-accent bg-page/90 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-wide text-accent backdrop-blur transition hover:bg-accent hover:text-white"
                      onClick={() => openProject(project)}
                    >
                      {t.projects.details}
                      <ExternalLink size={13} />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-5 text-left">
                    <h3 className="about-title-sour-gummy text-2xl leading-tight text-fg md:text-3xl">
                      {tr(project.title)}
                    </h3>

                    {project.company ? (
                      <p className="text-sm text-muted">
                        {tr(project.company)} · {tr(project.period)}
                      </p>
                    ) : null}

                    {project.isPrivate ? (
                      <p className="inline-flex items-center gap-1.5 text-xs text-highlight">
                        <Lock size={13} />
                        {t.projects.private}
                      </p>
                    ) : null}

                    <div className="mt-auto flex flex-wrap gap-2 pt-1">
                      {project.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-accent px-3 py-1 text-xs text-fg-soft"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedProject ? (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="presentation"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[2rem] border border-highlight bg-modal px-5 py-8 text-fg shadow-2xl shadow-black/60 sm:px-10"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-col gap-4 border-b border-highlight pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="about-title-sour-gummy text-3xl text-highlight md:text-4xl">
                  {tr(selectedProject.title)}
                </h3>
                {selectedProject.company ? (
                  <p className="mt-1 text-sm text-muted">
                    {tr(selectedProject.category)} · {tr(selectedProject.company)} ·{" "}
                    {tr(selectedProject.period)}
                  </p>
                ) : null}
              </div>

              <div className="flex items-center gap-3">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-highlight px-5 py-2 text-sm font-semibold text-highlight transition hover:bg-highlight hover:text-modal"
                  >
                    {t.projects.viewRepo}
                  </a>
                ) : null}

                {selectedProject.isPrivate ? (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-highlight">
                      <Lock size={15} />
                      {t.projects.private}
                    </span>
                    <button
                      type="button"
                      aria-expanded={showPrivacyNote}
                      aria-controls="privacy-note"
                      className="inline-flex items-center gap-1 text-fg-secondary underline underline-offset-4 transition hover:text-accent"
                      onClick={() => setShowPrivacyNote((open) => !open)}
                    >
                      <Info size={15} />
                      {t.projects.whyNoLink}
                    </button>
                  </div>
                ) : null}

                <button
                  type="button"
                  aria-label={t.projects.close}
                  className="text-highlight transition hover:text-accent"
                  onClick={() => setSelectedProject(null)}
                >
                  <X size={30} />
                </button>
              </div>
            </div>

            {selectedProject.isPrivate && showPrivacyNote ? (
              <p
                id="privacy-note"
                role="note"
                className="mt-5 rounded-2xl border border-line-strong bg-panel px-5 py-4 leading-7 text-fg-soft"
              >
                {t.projects.privacyNote}
              </p>
            ) : null}

            <div className="grid gap-8 pt-7 md:grid-cols-[0.8fr_1.2fr]">
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={tr(selectedProject.alt)}
                  decoding="async"
                  className="max-h-[31rem] w-full rounded-2xl object-cover"
                />
              ) : (
                <ProjectCover
                  project={selectedProject}
                  className="min-h-64 w-full rounded-2xl md:max-h-[31rem]"
                />
              )}

              <div className="space-y-6 border-highlight md:border-r md:pr-8">
                <div>
                  <h4 className="about-title-sour-gummy text-2xl text-highlight">
                    {t.projects.challenge}
                  </h4>
                  <p className="mt-3 leading-8 text-fg-soft">
                    {tr(selectedProject.challenge)}
                  </p>
                </div>

                <div>
                  <h4 className="about-title-sour-gummy text-2xl text-highlight">
                    {t.projects.contribution}
                  </h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-fg-soft">
                    {selectedProject.contribution.map((item) => (
                      <li key={tr(item)}>{tr(item)}</li>
                    ))}
                  </ul>
                </div>

                {selectedProject.inProgress ? (
                  <div>
                    <h4 className="about-title-sour-gummy text-2xl text-highlight">
                      {t.projects.inProgress}
                    </h4>
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-fg-secondary">
                      {selectedProject.inProgress.map((item) => (
                        <li key={tr(item)}>{tr(item)}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div>
                  <h4 className="about-title-sour-gummy text-2xl text-highlight">
                    {t.projects.impact}
                  </h4>
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-fg-soft">
                    {selectedProject.impact.map((item) => (
                      <li key={tr(item)}>{tr(item)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

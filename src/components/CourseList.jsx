import { useLanguage } from "../i18n/languageContext";
import { ExternalLink, FileBadge, X } from "lucide-react";

// fenêtre listant les certificats d'un parcours, chacun ouvert dans un nouvel onglet
export default function CourseList({ certificate, onClose }) {
  const { t, tr } = useLanguage();
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-list-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] border border-highlight bg-modal px-5 py-7 text-fg shadow-2xl shadow-black/60 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-highlight pb-4">
          <div>
            <h3
              id="course-list-title"
              className="about-title-sour-gummy text-3xl text-highlight"
            >
              {tr(certificate.title)}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {t.certificates.obtained(certificate.courses.length)}
            </p>
          </div>

          <button
            type="button"
            aria-label={t.certificates.closeList}
            className="text-highlight transition hover:text-accent"
            onClick={onClose}
          >
            <X size={28} />
          </button>
        </div>

        <ul className="mt-5 space-y-3">
          {certificate.courses.map((course) => (
            <li key={course.id}>
              <a
                href={course.file}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-line-strong bg-panel px-4 py-3 transition hover:border-accent"
              >
                <FileBadge size={20} className="shrink-0 text-accent" />
                <span className="flex-1 text-sm text-fg-soft">
                  {course.title}
                </span>
                <ExternalLink
                  size={16}
                  className="shrink-0 text-faint transition group-hover:text-accent"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

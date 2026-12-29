import { useLanguage } from "../i18n/languageContext";
import { useEffect, useState } from "react";
import CourseList from "../components/CourseList";
import Post from "../components/Post";
import Reveal from "../components/Reveal";
import certificates from "../data/certificates";

export default function Certificates() {
  const { t, tr } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCourses, setSelectedCourses] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
        setSelectedCourses(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section
        id="certifications"
        className="snap-start min-h-screen scroll-mt-24 bg-page px-6 pb-12 pt-24 text-fg"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal
            as="h2"
            className="about-title-sour-gummy mb-10 text-center text-4xl text-accent md:text-5xl"
          >
            {t.certificates.title}
          </Reveal>

          <div className="grid justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-4">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.id} delay={index * 90}>
                <Post
                  {...certificate}
                  title={tr(certificate.title)}
                  alt={tr(certificate.alt)}
                  description={tr(certificate.description)}
                  onImageClick={() =>
                    setSelectedImage({
                      src: certificate.image,
                      alt: tr(certificate.alt),
                    })
                  }
                >
                  {certificate.scoreImage ? (
                    <button
                      type="button"
                      className="rounded-full border border-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-white"
                      onClick={() =>
                        setSelectedImage({
                          src: certificate.scoreImage,
                          alt: tr(certificate.scoreAlt),
                        })
                      }
                    >
                      {t.certificates.viewScore}
                    </button>
                  ) : null}

                  {certificate.courses ? (
                    <button
                      type="button"
                      className="rounded-full border border-accent px-4 py-2 text-xs font-semibold uppercase tracking-wide text-accent transition hover:bg-accent hover:text-white"
                      onClick={() => setSelectedCourses(certificate)}
                    >
                      {t.certificates.viewCertificates(certificate.courses.length)}
                    </button>
                  ) : null}
                </Post>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {selectedCourses ? (
        <CourseList
          certificate={selectedCourses}
          onClose={() => setSelectedCourses(null)}
        />
      ) : null}

      {selectedImage ? (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 px-4"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >
          <button
            type="button"
            aria-label={t.certificates.closePreview}
            className="absolute right-5 top-5 rounded-full border border-gray-400 px-3 py-1 text-sm text-white hover:border-accent hover:text-accent"
            onClick={() => setSelectedImage(null)}
          >
            {t.certificates.close}
          </button>

          <img
            src={selectedImage.src}
            alt={selectedImage.alt}
            decoding="async"
            className="max-h-[88vh] w-auto max-w-full rounded-xl border border-gray-600 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      ) : null}
    </>
  );
}

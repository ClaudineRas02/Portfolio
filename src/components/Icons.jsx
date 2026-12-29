export default function Icons({ icons = [] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
      {icons.map(({ id, label, href, icon: Icon }) => {
        const isMail = href.startsWith("mailto:");

        return (
          <a
            key={id}
            href={href}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noreferrer"}
            aria-label={label}
            title={label}
            className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-lg border border-line-strong bg-card text-fg transition hover:border-accent hover:text-accent"
          >
            <Icon size={26} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

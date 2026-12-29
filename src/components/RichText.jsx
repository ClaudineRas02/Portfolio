// met en valeur les passages écrits entre **doubles astérisques**
export default function RichText({ text }) {
  return text.split("**").map((part, index) =>
    index % 2 === 1 ? (
      <span
        key={index}
        className="about-title-sour-gummy font-bold text-accent"
      >
        {part}
      </span>
    ) : (
      part
    ),
  );
}

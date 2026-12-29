const Card = ({
  icon,
  title,
  description,
  className = "",
  descriptionClassName = "",
  children,
}) => {
  return (
    <div
      className={`group h-full bg-card border border-line rounded-2xl p-6 flex flex-col gap-4
                 transition-colors transition-shadow duration-300
                 hover:border-accent/40
                 hover:shadow-lg hover:shadow-accent/10 ${className}`}
    >
      <div className="flex items-center gap-4">
        <div
          className="w-12 h-12 rounded-xl
                     bg-accent
                     flex items-center justify-center
                     text-white text-xl
                     shadow-md shadow-accent/20
                     group-hover:scale-110
                     transition-transform duration-300"
        >
          {icon}
        </div>

        <h3 className="text-fg font-semibold text-lg">{title}</h3>
      </div>

      <p className={`text-muted text-sm leading-relaxed ${descriptionClassName}`}>
        {description}
      </p>

      {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
    </div>
  );
};

export default Card;

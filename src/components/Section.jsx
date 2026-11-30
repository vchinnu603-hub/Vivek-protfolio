
export default function Section({
  id,
  title,
  children,
  className = "",
  titleClassName = "",
  dividerClassName = "",
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 w-full py-12 sm:py-16 ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-10">
        <h2
          className={`font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl ${titleClassName}`}
        >
          {title}
        </h2>

        <div
          className={`mt-4 mb-10 h-1 w-24 rounded-full ${dividerClassName}`}
          aria-hidden="true"
        />

        {children}
      </div>
    </section>
  );
}

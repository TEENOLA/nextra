type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  /** Use on dark backgrounds. */
  isLight?: boolean;
  isCentered?: boolean;
};

/** The small label and large heading that open every section. */
export default function SectionHeading({ eyebrow, title, isLight = false, isCentered = false }: SectionHeadingProps) {
  return (
    <div className={isCentered ? "text-center" : ""}>
      <p className={`mb-3 text-sm font-semibold uppercase tracking-widest ${isLight ? "text-brand-light" : "text-eyebrow"}`}>
        {eyebrow}
      </p>
      <h2
        className={`max-w-2xl font-heading text-3xl font-bold leading-tight md:text-[40px] ${
          isLight ? "text-white" : "text-ink"
        } ${isCentered ? "mx-auto" : ""}`}
      >
        {title}
      </h2>
    </div>
  );
}

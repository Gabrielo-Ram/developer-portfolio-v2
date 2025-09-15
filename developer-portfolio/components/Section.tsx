interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * A wrapper element that delinates a new section of the page
 *
 * @example
 * ```tsx
 * <Section title="Hero Page">
 *   <h1>This is the hero page.</h1>
 *   <p>Welcome to the hero page!</p>
 * </Section>
 * ```
 */
function Section({ title, children, className }: SectionProps) {
  return (
    <section id={title} className={`relative text-6xl ${className}`}>
      {children}
    </section>
  );
}

export default Section;

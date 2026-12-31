export default function PageIntro({ eyebrow, title, subheading, subheadingLevel = 2, description, headingLevel = 1 }) {
  const Heading = `h${headingLevel}`;
  const Subheading = `h${subheadingLevel}`;

  return (
    <div className={`page-intro${subheading ? ' page-intro-with-subheading' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading>{title}</Heading>
      {subheading && <Subheading>{subheading}</Subheading>}
      <p>{description}</p>
    </div>
  );
}

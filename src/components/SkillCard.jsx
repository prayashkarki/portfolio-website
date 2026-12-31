import RevealOnScroll from './RevealOnScroll';

export default function SkillCard({ skill, index = 0 }) {
  const Icon = skill.icon;

  return (
    <RevealOnScroll
      as="article"
      className="skill-card surface-card"
      delay={Math.min(index * 35, 200)}
    >
      <span className="skill-icon">
        <Icon size={21} strokeWidth={1.8} />
      </span>
      <div>
        <h3>{skill.name}</h3>
        <p>{skill.category}</p>
      </div>
    </RevealOnScroll>
  );
}

import { stack } from '@/data/skills';
import SectionHead from './SectionHead';

export default function Skills() {
  return (
    <section className="section" id="skills">
      <SectionHead num="04" title="Stack" aside="What I work with" />

      {stack.map((row) => (
        <div key={row.label} className="rule-row stack-row">
          <div className="rule-key">{row.label}</div>
          <div className="stack-items">{row.items}</div>
        </div>
      ))}
    </section>
  );
}

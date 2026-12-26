import { experience } from '@/data/experience';
import SectionHead from './SectionHead';

export default function Timeline() {
  return (
    <section className="section" id="experience">
      <SectionHead num="03" title="Experience & education" />

      {experience.map((item) => (
        <div key={item.title} className="rule-row timeline-row">
          <div className="rule-key">{item.date}</div>
          <div>
            <div className="timeline-head">
              <h3>{item.title}</h3>
              <span className="org">{item.subtitle}</span>
            </div>
            {item.bullets[0] && <p>{item.bullets[0]}</p>}
            {item.bullets.length > 1 && (
              <details className="experience-details">
                <summary>More about this role</summary>
                <ul>
                  {item.bullets.slice(1).map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

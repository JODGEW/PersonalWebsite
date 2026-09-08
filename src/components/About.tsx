import { aboutRows } from '@/data/personal';
import SectionHead from './SectionHead';

export default function About() {
  return (
    <section className="section" id="about">
      <SectionHead num="01" title="About" aside="Get to know me" />

      <div className="about-grid">
        <div className="about-story">
          <p className="about-headline">Useful AI takes<br /><em>careful engineering.</em></p>
          <p>My focus is the engineering around an AI feature: evaluating what the model returns, checking what can reach the user, and operating the system behind it.</p>
          <p>At ResumeMatch, I built an offline evaluation harness and a deterministic guard that checks declared keywords in suggested edits against source evidence. I also own the interface, authentication, caching, and monitoring for this live beta. My project notes explain both the measurements and what they do not establish.</p>
          <p>Earlier, I shipped web and mobile software at Clipp and CAN International, working on GraphQL performance, cross-service tests, and document processing. That full-stack experience underpins how I build AI applications today.</p>
        </div>
        <div className="about-panel">
          <dl className="about-rows">
            {aboutRows.map((row) => (
              <div key={row.label} className="about-row">
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  );
}

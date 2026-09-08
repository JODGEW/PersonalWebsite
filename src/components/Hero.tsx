'use client';

import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { heroFacts, personalInfo } from '@/data/personal';
import { scrollToSection } from '@/lib/scroll';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-top">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span>
              {personalInfo.role} · {personalInfo.location}
            </span>
          </div>

          <p className="hero-greeting">Hi, I’m Wenhao.</p>
          <h1 className="hero-title">AI products.<br /><em>Reliability first.</em></h1>

          <p className="hero-lede">{personalInfo.lede}</p>

          <p className="hero-sub">
            Engineer and founder at{' '}
            <a
              href="https://resumematchapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
            >
              ResumeMatch
            </a>
            , a live beta where I build resume analysis and voice-interview features,
            evaluate model outputs, and check suggested edits against source evidence.
            I own the React interface, Python services, and AWS operations.
          </p>

          <div className="hero-actions">
            <a
              href="#projects"
              className="btn btn-solid"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
            >
              Selected work
              <ArrowDownRight />
            </a>
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Résumé
              <ArrowUpRight />
            </a>
            <a
              href="#contact"
              className="btn btn-quiet"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Get in touch
            </a>
          </div>
          <div className="hero-socials">
            <a href={personalInfo.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a>
            <a href="https://github.com/JODGEW" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>
            <span>AWS Certified Developer</span>
          </div>
        </div>

        <div className="hero-side">
          <div className="portrait-label"><span className="portrait-dot" /> NEW YORK, NY</div>
          <div className="hero-portrait">
            <Image
              src={personalInfo.portraitPath}
              alt={personalInfo.name}
              width={480}
              height={600}
              priority
              sizes="(max-width: 768px) 300px, 320px"
            />
          </div>

          <dl className="fact-list">
            {heroFacts.map((fact) => (
              <div key={fact.key} className="fact-row">
                <dt>{fact.key}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="hero-bottom"><span>Evaluation, evidence, and production delivery.</span><a href="#projects">Explore selected work <ArrowDownRight size={16} /></a></div>
    </section>
  );
}

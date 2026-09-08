'use client';

import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { personalInfo } from '@/data/personal';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

export default function Contact() {
  const { copy, copied } = useCopyToClipboard();

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="contact-eyebrow">06 · Get in touch</span>
          <h2 className="contact-title">
            Let&rsquo;s build
            <br />
            something solid.
          </h2>
          <p className="contact-note">
            Building an AI application or adding AI to an existing product?
            I’m interested in software engineering roles spanning LLM workflows,
            evaluation, and full-stack product delivery.
          </p>
        </div>

        <div className="contact-actions">
          <a href={`mailto:${personalInfo.email}`} className="contact-action filled"><span>Say hello</span><ArrowUpRight /></a>
          <button
            type="button"
            className="contact-action"
            aria-label={`Copy email address ${personalInfo.email}`}
            onClick={() => copy(personalInfo.email)}
          >
            <span>{copied ? 'Copied to clipboard' : personalInfo.email}</span>
            {copied ? <Check /> : <Copy />}
          </button>

          <a
            href={personalInfo.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action"
          >
            <span>LinkedIn</span>
            <ArrowUpRight />
          </a>

          <a
            href={personalInfo.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-action filled"
          >
            <span>Download résumé</span>
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}

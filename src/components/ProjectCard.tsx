'use client';

import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Expand } from 'lucide-react';
import type { ProjectItem } from '@/types';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useLightbox } from './ImageLightbox';
import AudioPlayer from './AudioPlayer';

/**
 * Renders a result headline, showing the `**…**` spans in the accent colour so
 * the measurement reads before the sentence around it.
 */
function headlineParts(headline: string) {
  return headline
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className="result-figure">
          {part}
        </span>
      ) : (
        part
      )
    );
}

interface Props {
  project: ProjectItem;
  featured: boolean;
  index: number;
}

export default function ProjectRow({ project, featured, index }: Props) {
  const lightbox = useLightbox();
  const { ref, active } = useScrollReveal<HTMLElement>();

  return (
    <article
      ref={ref}
      className={`work-row reveal ${featured ? 'featured' : ''} ${active ? 'active' : ''}`}
    >
      <div className="work-media">
        {project.mediaType === 'image' && project.imageSrc && (
          <div className="work-frame">
            <div className="work-frame-inner">
              <Image
                src={project.imageSrc}
                alt={project.title}
                className={project.imageFit === 'cover' ? 'fit-cover' : undefined}
                width={900}
                height={540}
                sizes="(max-width: 768px) 100vw, 550px"
              />
            </div>
            <button
              className="expand-btn"
              aria-label={`Expand ${project.title} screenshot`}
              onClick={(e) =>
                lightbox.open(
                  project.expandSrc ?? project.imageSrc!,
                  project.title,
                  e.currentTarget
                )
              }
            >
              <Expand />
            </button>
          </div>
        )}

        {project.mediaType === 'audio' && project.audioSrc && (
          <AudioPlayer src={project.audioSrc} label="Cloned voice sample" />
        )}
      </div>

      <div className="work-text">
        <div className="work-kind"><span>{project.kind}</span><span className="work-number">{String(index).padStart(2, '0')}</span></div>
        <h3 className="work-title">{project.title}</h3>
        <p className="work-desc">{project.description}</p>

        {project.results && (
          <div className="result-list">
            {project.results.map((result) => (
              <div className="result" key={result.label}>
                <div className="result-label">{result.label}</div>
                <p className="result-headline">{headlineParts(result.headline)}</p>
                <p className="result-meta">{result.meta}</p>
              </div>
            ))}
          </div>
        )}

        {project.limits && (
          <details className="work-limits">
            <summary>
              Method &amp; limits
              <ChevronDown />
            </summary>
            <ul>
              {project.limits.map((limit) => (
                <li key={limit}>{limit}</li>
              ))}
            </ul>
          </details>
        )}

        <div className="chip-row">
          {project.techStack.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="work-links">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-link"
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
            >
              {link.label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

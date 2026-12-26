import type { ProjectItem } from '@/types';

export const projects: ProjectItem[] = [
  {
    title: 'ResumeMatch',
    kind: 'Live beta · evaluation & evidence',
    mediaType: 'image',
    imageSrc: '/images/resumematch.webp',
    expandSrc: '/images/resumematch.png',
    description:
      'A low-traffic AI beta for resume analysis and voice-based mock interviews. I built and operate the React interface, Python services, Bedrock pipeline, authentication, caching, and monitoring on AWS. The rewrite guard checks declared keywords against resume evidence.',
    results: [
      {
        label: 'Rewrite evaluation',
        headline: 'Guard rejected **22 of 31** proposed edits as unevidenced',
        meta: 'Offline sweep, July 11, 2026 · 60 runs',
      },
      {
        label: 'Cache measurement',
        headline:
          'Median Lambda-internal time **20 ms** on cache hit vs **34.2 s** on miss',
        meta: '140 production log events, Apr 29–Jul 25, 2026 · 20 hits, 120 misses',
      },
    ],
    limits: [
      'Sweep design: 10 fixtures × 3 configurations × 2 runs. Rejections are rule-based judgments, not human-confirmed fabrications.',
      'Guard precision is unmeasured and known bypasses remain.',
      'Cache timing starts after text extraction and excludes event delivery, startup, OCR, and frontend polling; it is not end-to-end latency.',
    ],
    links: [
      { label: 'Visit ResumeMatch', href: 'https://resumematchapp.com', external: true },
    ],
    techStack: ['Python', 'React', 'AWS Bedrock', 'Lambda', 'DynamoDB'],
  },
  {
    title: 'Financial Document Intelligence Agent',
    kind: 'Local project · RAG & grounding',
    mediaType: 'image',
    imageSrc: '/images/FDIA.webp',
    expandSrc: '/images/FDIA.png',
    description:
      'A personal RAG agent with local-first Chroma retrieval, web-search fallback, source-attributed answers, and an audit trail. I fixed a validator that checked truncated audit excerpts instead of full retrieved chunks.',
    results: [
      {
        label: 'Grounding measurement',
        headline:
          'Unsupported numeric-token rate fell from **6.4% to 2.9%** after the fix',
        meta: 'Mean per-case rate across 23 local-retrieval cases · same 32 questions rerun',
      },
    ],
    limits: [
      'Live-model rerun, not a controlled A/B test or a claim-level accuracy measure. Metric is the unsupported numeric-token substring rate.',
      'The RAG evaluation uses a small synthetic corpus; a separate comparison workflow uses real SEC filings.',
      'Runs locally; not deployed.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/JODGEW/Financial-Document-Intelligence-Agent',
        external: true,
      },
    ],
    techStack: ['Python', 'AWS Bedrock', 'LangChain', 'Chroma', 'FastAPI', 'React'],
  },
  {
    title: 'Order Processing System',
    kind: 'Local project · backend design',
    mediaType: 'image',
    imageSrc: '/images/order-processing-system.webp',
    expandSrc: '/images/order-processing-system.png',
    description:
      'A personal Spring Boot project implementing a PostgreSQL transactional outbox, a Kafka consumer with a processed-event ledger, and optimistic locking for order state.',
    limits: [
      'The normal end-to-end path was checked locally.',
      'Failure recovery, duplicate delivery, and concurrency behavior have not been verified.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/JODGEW/Order-Processing-System',
        external: true,
      },
    ],
    techStack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Audio Cloning on Historical Figures',
    kind: 'Research paper',
    mediaType: 'image',
    imageSrc: '/images/audio-cloning-paper.webp',
    expandSrc: '/images/audio-cloning-paper.png',
    imageFit: 'cover',
    description:
      'An M.S. capstone using a pretrained voice-cloning pipeline to narrate the decision from Brown v. Board of Education. Written up with Dr. David Doermann at University at Buffalo.',
    limits: [
      'My work covered preprocessing and inference on a pretrained pipeline, with no training or fine-tuning.',
    ],
    links: [
      { label: 'Read the paper', href: '/files/AudioCloning_Paper.pdf', external: true },
    ],
    techStack: ['TensorFlow', 'Python', 'WaveNet', 'SV2TTS'],
  },
  {
    title: 'Monocular Depth Estimation',
    kind: 'Research paper',
    mediaType: 'image',
    imageSrc: '/images/MDE.webp',
    expandSrc: '/images/MDE.png',
    description:
      'An encoder-decoder CNN that estimates 3D distance from a single 2D image, with applications in robotics, autonomous vehicles, and augmented reality.',
    links: [
      {
        label: 'Read the paper',
        href: '/files/monocular_depth_estimation.pdf',
        external: true,
      },
    ],
    techStack: ['PyTorch', 'Computer Vision', 'CNN', 'OpenCV'],
  },
];

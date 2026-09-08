import type { TimelineItem } from '@/types';

// Roles and dates verified against LinkedIn on 2026-09-07.
// Claims reconciled with the user-confirmed interview playbook on 2026-09-07.
export const experience: TimelineItem[] = [
  {
    date: 'Nov 2025 – Present',
    title: 'ResumeMatch',
    subtitle: 'Founder & Software Engineer',
    bullets: [
      'Built and operate a low-traffic AI beta for resume analysis and voice-based mock interviews, from the React interface to Python Lambda services, authentication, and monitoring.',
      'Built an offline evaluation harness and a deterministic rewrite guard that checks declared keywords against source evidence. Guard precision is unmeasured and known bypasses remain; selected measurements appear in the project section.',
      'Integrated a multi-model Bedrock pipeline, using Haiku for extraction and matching work and Sonnet for ranking and rewriting. Frontend CI/CD handles linting, tests, builds, and deployment; backend deployment is manual.',
      'Added DynamoDB caching with SHA-256 content hashing and gzip compression to accelerate repeat analyses and eliminate model calls on cache hits.',
      'Shipped voice-based mock interviews with Deepgram transcription, domain-specific key-term prompting, DynamoDB session state, and Bedrock feedback.',
    ],
  },
  {
    date: 'Sep 2024 – Jun 2025',
    title: 'Clipp',
    subtitle: 'Software Engineer',
    bullets: [
      'Addressed an N+1 query pattern with DataLoader in the GraphQL items resolver, batching order IDs into a single query without changing the schema. No before/after latency measurement was taken.',
      'Built a modular Jest framework across Payments, Purchase Orders, and Returns, using TypeScript contract validation to catch cross-service mismatches.',
      'Used Datadog logs to trace interrupted order processing to resolver timeouts and fix the underlying query patterns.',
      'Built a Python ordering-chatbot MVP and recommended Botpress for conversation-flow control. The tool decision held during my tenure; the work did not reach a full launch.',
    ],
  },
  {
    date: 'Apr 2024 – Sep 2024',
    title: 'CAN International Corp',
    subtitle: 'Software Engineer',
    bullets: [
      'Built and launched a React Native application using Firebase for rewards, payments, job listings, and member workflows.',
      'Integrated Azure Logic Apps and Form Recognizer to extract PDF job-description fields and prefill forms, with manual-entry fallback. Adoption, time savings, and error rates were not tracked.',
      'Resized and compressed profile images before upload to Firebase Storage to reduce transfer size.',
    ],
  },
  {
    date: 'Aug 2022 – Jun 2024',
    title: 'M.S. Engineering Science (Artificial Intelligence)',
    subtitle: 'University at Buffalo, SUNY',
    bullets: [],
  },
  {
    date: 'Aug 2018 – Jun 2022',
    title: 'B.S. Computer Science',
    subtitle: 'University at Buffalo, SUNY',
    bullets: [],
  },
  {
    date: 'Issued Feb 2026',
    title: 'AWS Certified Developer – Associate',
    subtitle: 'Amazon Web Services',
    bullets: [],
  },
];

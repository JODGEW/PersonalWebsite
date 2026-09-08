import type { BlogData } from '@/types';
import { latestBlog } from './generated/latestBlog';

export const blogData: BlogData = {
  featuredPost: {
    title: 'My resume tool won’t rewrite your resume, and that’s the feature',
    url: 'https://blog.wenhaohe.com/posts/my-resume-tool-wont-rewrite-your-resume-and-thats-the-feature',
    description: 'What an offline evaluation revealed about unsupported AI edits, why I built an evidence filter, and what the production logs showed afterward.',
  },
  latestPost: latestBlog,
  description:
    'Deep dives into machine learning fundamentals and system design patterns, from neural networks to transformers, and from video streaming to ticketing platforms.',
  topics: [
    { icon: 'Brain', label: 'Machine learning' },
    { icon: 'Network', label: 'System design' },
    { icon: 'Settings', label: 'Engineering solutions' },
  ],
  visitUrl: 'https://blog.wenhaohe.com',
  visitLabel: 'blog.wenhaohe.com',
};

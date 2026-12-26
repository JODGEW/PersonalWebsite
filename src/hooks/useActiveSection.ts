'use client';

import { useEffect, useState } from 'react';

const SECTION_IDS = [
  'about',
  'projects',
  'experience',
  'skills',
  'blogs',
  'contact',
];

export function useActiveSection() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    function update() {
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) current = id;
      }
      // The last section is too short to reach the line above on most screens.
      const { scrollHeight } = document.documentElement;
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) {
        current = SECTION_IDS[SECTION_IDS.length - 1];
      }
      setActiveSection(current);
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return activeSection;
}

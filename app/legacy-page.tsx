'use client';
import { useEffect } from 'react';
export default function LegacyPage({ html, title }: { html: string; title: string }) {
  useEffect(() => {
    document.title = title;
    const s = document.createElement('script'); s.src = '/assets/js/script.js'; s.defer = true; document.body.appendChild(s);
    return () => { s.remove(); };
  }, [title]);
  return <main dangerouslySetInnerHTML={{ __html: html }} />;
}

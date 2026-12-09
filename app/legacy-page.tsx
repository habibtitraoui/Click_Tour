'use client';

import { useEffect, useMemo } from 'react';
import Swiper from 'swiper';
import { Autoplay, Pagination } from 'swiper/modules';
import DOMPurify from 'isomorphic-dompurify';
import 'swiper/css';
import 'swiper/css/pagination';

Swiper.use([Autoplay, Pagination]);

let legacyScriptPromise: Promise<void> | undefined;

declare global {
  interface Window {
    Swiper: typeof Swiper;
    initializeClickTour?: () => (() => void) | undefined;
  }
}

function loadLegacyScript() {
  if (window.initializeClickTour) return Promise.resolve();
  if (!legacyScriptPromise) {
    legacyScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/assets/js/script.js';
      script.onload = () => resolve();
      script.onerror = () => {
        legacyScriptPromise = undefined;
        reject(new Error('Unable to load Click Tour interactions'));
      };
      document.body.appendChild(script);
    });
  }
  return legacyScriptPromise;
}

export default function LegacyPage({ html, title }: { html: string; title: string }) {
  const safeHtml = useMemo(() => DOMPurify.sanitize(html), [html]);

  useEffect(() => {
    document.title = title;
    window.Swiper = Swiper;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    loadLegacyScript().then(() => {
      if (!cancelled) cleanup = window.initializeClickTour?.();
    }).catch((error: unknown) => console.error(error));
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [title, html]);

  return <main dangerouslySetInnerHTML={{ __html: safeHtml }} />;
}

import React, { useEffect, useRef } from 'react';

// The page is identical for every visitor. Only the optional visual enhancement
// depends on the client. No renderer import, model fetch or WebGL probe at startup.
export function canShowModels(client, reducedMotion) {
  if (!client || reducedMotion || client.webdriver || client.connection?.saveData) return false;
  const ua = client.userAgent || '';
  return !!ua && !/bot|spider|crawl|slurp|preview|fetch|lighthouse|headless|pagespeed|prerender|facebookexternalhit|mediapartners|googleother|google-inspectiontool|google-extended|chatgpt|openai|claude|anthropic|perplexity|bytespider|cohere|apple-pubsub|bingpreview|yandex|duckduckgo|archive\.org|archive[._ ]?team|ia_archiver|curl\/|wget\//i.test(ua);
}

export default function HomeModel({ kind, diluted, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!window.IntersectionObserver || !canShowModels(window.navigator, motion?.matches)) return;
    let mount;
    let disposed = false;
    let visible = false;
    let loading = false;
    async function show() {
      if (disposed || !visible || document.hidden || !canShowModels(window.navigator, motion?.matches)) {
        mount?.hide();
        return;
      }
      if (mount) return mount.show();
      if (loading) return;
      loading = true;
      try {
        const { attach } = await import(/* webpackChunkName: "lab-objects" */ './homeScene');
        if (disposed || !visible || document.hidden || !canShowModels(window.navigator, motion?.matches)) return;
        mount = attach(host, kind, diluted);
        mount.show();
      } catch {
        // Leave the original illustration in place on unsupported devices.
        mount?.dispose();
        mount = null;
      } finally {
        loading = false;
      }
    }
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      show();
    });
    observer.observe(host);
    document.addEventListener('visibilitychange', show);
    motion?.addEventListener?.('change', show);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', show);
      motion?.removeEventListener?.('change', show);
      mount?.dispose();
    };
  }, [kind, diluted]);

  return <span ref={ref} className="bench-object" aria-hidden="true">{children}</span>;
}

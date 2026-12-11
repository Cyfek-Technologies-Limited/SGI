"use client";

import { useEffect, useRef } from "react";

export default function CapturedHomepage({ markup }: { markup: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;

    const preventPendingNavigation = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest("a[data-pending-page]")) {
        event.preventDefault();
      }
    };
    container.addEventListener("click", preventPendingNavigation);

    const scripts = Array.from(container.querySelectorAll("script"));
    const loaded: HTMLScriptElement[] = [];

    for (const original of scripts) {
      const script = document.createElement("script");
      for (const attr of Array.from(original.attributes)) script.setAttribute(attr.name, attr.value);
      script.textContent = original.textContent;
      original.replaceWith(script);
      loaded.push(script);
    }
    return () => {
      container.removeEventListener("click", preventPendingNavigation);
      loaded.forEach((script) => script.remove());
    };
  }, []);

  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}

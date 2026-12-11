"use client";

import { useEffect, useRef } from "react";

export default function CapturedHomepage({ markup }: { markup: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const closeFallbackPanels = () => {
      container.querySelectorAll<HTMLElement>(".qfc-header__panel").forEach((panel) => {
        panel.classList.remove("open");
      });
      container.querySelectorAll<HTMLButtonElement>("[data-qfc-panel]").forEach((button) => {
        button.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
      });
      container.querySelector("#main-header")?.classList.remove("is-open");
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const navButton = target.closest<HTMLButtonElement>("[data-qfc-panel]");
      if (navButton) {
        event.preventDefault();
        event.stopPropagation();
        const panelId = navButton.dataset.qfcPanel;
        const panel = panelId ? container.querySelector<HTMLElement>(`#${CSS.escape(panelId)}`) : null;
        const wasOpen = panel?.classList.contains("open") ?? false;
        closeFallbackPanels();
        if (panel && !wasOpen) {
          panel.classList.add("open");
          navButton.classList.add("active");
          navButton.setAttribute("aria-expanded", "true");
          container.querySelector("#main-header")?.classList.add("is-open");
        }
        return;
      }

      if (target.closest("a[data-pending-page]")) {
        event.preventDefault();
      }

      if (!target.closest("#qfcHeaderShell")) {
        closeFallbackPanels();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeFallbackPanels();
      }
    };

    container.addEventListener("click", handleClick, true);
    container.addEventListener("keydown", handleKeyDown);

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
      container.removeEventListener("click", handleClick, true);
      container.removeEventListener("keydown", handleKeyDown);
      loaded.forEach((script) => script.remove());
    };
  }, []);

  return <div ref={root} dangerouslySetInnerHTML={{ __html: markup }} />;
}

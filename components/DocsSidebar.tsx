"use client";

import { useEffect, useState } from "react";
import { Menu, X, BookOpen } from "lucide-react";
import { useTranslation } from 'react-i18next';

export type DocsSection = {
  id: string;
  label: string;
  depth?: 0 | 1;
};

export default function DocsSidebar({ sections }: { sections: DocsSection[] }) {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-100px 0px -80% 0px" }
    );

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="sticky top-16 z-30 flex items-center justify-between border-b border-border bg-background/95 px-6 py-3 backdrop-blur lg:hidden">
        <span className="flex items-center gap-2 text-sm font-semibold">
          <BookOpen className="h-4 w-4 text-accent" />{t('docssidebarDocs')}</span>
        <button
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={t('ariaLabelToggleDocsNavigation')}
          className="rounded-lg p-1.5 text-muted hover:bg-surface-2 hover:text-foreground"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <aside
        className={`${
          mobileOpen ? "block" : "hidden"
        } border-b border-border bg-background lg:sticky lg:top-16 lg:block lg:h-[calc(100vh-4rem)] lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r`}
      >
        <nav className="space-y-0.5 p-6">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className={`block w-full rounded-md px-3 py-1.5 text-left text-sm transition ${
                s.depth ? "pl-6 text-muted" : "font-medium"
              } ${
                activeId === s.id
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-surface-2 hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}

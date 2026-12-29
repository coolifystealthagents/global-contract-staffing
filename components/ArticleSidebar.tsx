'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export type TocItem = { id: string; label: string; level?: 2 | 3 };
type RelatedItem = { href: string; label: string; meta?: string };
type SidebarCta = { eyebrow: string; heading: string; body: string; buttonLabel: string; buttonHref: string };

export function ArticleSidebar({ items, related = [], cta }: { items: TocItem[]; related?: RelatedItem[]; cta?: SidebarCta }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    const sections = items
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-12% 0px -72% 0px', threshold: [0, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="article-sidebar" aria-label="Article navigation" data-article-sidebar="true">
      <div className="article-sidebar-rail">
        <nav className="article-toc-card" aria-label="On this page">
          <p className="article-sidebar-label">On this page</p>
          <ol className="article-toc-list">
            {items.map((item) => (
              <li key={item.id} className={item.level === 3 ? 'article-toc-item is-sub' : 'article-toc-item'}>
                <a href={`#${item.id}`} aria-current={activeId === item.id ? 'location' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {cta && (
          <section className="article-side-cta" aria-label="Consultation">
            <p className="article-side-eyebrow">{cta.eyebrow}</p>
            <p className="article-side-heading">{cta.heading}</p>
            <p className="article-side-body">{cta.body}</p>
            <a className="button article-side-cta-button owner-sidebar-cta" href={cta.buttonHref}>{cta.buttonLabel}</a>
          </section>
        )}
        {related.length > 0 && (
          <div className="article-related">
            <p className="article-sidebar-label">Related reading</p>
            {related.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.meta && <span>{item.meta}</span>}
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

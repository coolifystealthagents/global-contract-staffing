'use client';

type TocItem = { id: string; label: string; level?: 2 | 3 };

export function MobileToc({ items }: { items: TocItem[] }) {
  return (
    <details className="mobile-toc" aria-label="Article contents">
      <summary className="mobile-toc-toggle">
        <span>On this page</span>
      </summary>
      <nav
        id="mobile-toc-list"
        aria-label="Table of contents"
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) {
            event.currentTarget.closest('details')?.removeAttribute('open');
          }
        }}
      >
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={item.level === 3 ? 'is-sub' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}

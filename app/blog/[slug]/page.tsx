import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { ArticleSidebar, type TocItem } from '@/components/ArticleSidebar';
import { MobileToc } from '@/components/MobileToc';
import { blogBySlug, blogPosts } from '@/lib/content';
import { site } from '@/lib/site';
import type { GuideBanner, GuideBlock, InlineRun } from '@/lib/types';
import '../../article.css';

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const formatDate = (date: string) => new Intl.DateTimeFormat('en-US', {
  month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${date}T00:00:00Z`));

function InlineRuns({ runs }: { runs: InlineRun[] }) {
  return (
    <>
      {runs.map((run, index) => {
        if (!run.href) return <span key={index}>{run.text}</span>;
        const external = /^https?:\/\//.test(run.href) && !run.href.startsWith(`https://${site.domain}`);
        return (
          <a key={index} href={run.href} {...(external ? { rel: 'noopener noreferrer' } : {})}>
            {run.text}
          </a>
        );
      })}
    </>
  );
}

function SectionBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.kind === 'h3') return <h3 key={index} id={sectionId(block.text)}>{block.text}</h3>;
        if (block.kind === 'p') return <p key={index}><InlineRuns runs={block.runs} /></p>;
        if (block.kind === 'quote') return <blockquote key={index} className="article-sample-clause">{block.text}</blockquote>;
        if (block.kind === 'list') {
          return (
            <ul key={index} className="article-resource-list">
              {block.items.map((item, itemIndex) => <li key={itemIndex}><InlineRuns runs={item} /></li>)}
            </ul>
          );
        }
        return null;
      })}
    </>
  );
}

function CtaBanner({ banner }: { banner: GuideBanner }) {
  return (
    <aside className="article-banner" data-cta-placement={banner.placement} aria-label="Consultation">
      <div className="article-banner-copy">
        <p className="article-banner-eyebrow">{banner.eyebrow}</p>
        <p className="article-banner-heading">{banner.heading}</p>
        <p className="article-banner-body">{banner.body}</p>
      </div>
      <a className="button article-banner-button owner-sheet-banner-button" href={banner.buttonHref}>{banner.buttonLabel}</a>
    </aside>
  );
}

export function generateStaticParams() {
  return blogPosts.filter((post) => post.guide).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: path,
      publishedTime: post.publishedAt,
      images: post.thumbnail ? [{ url: post.thumbnail, width: 1200, height: 630, alt: `Editorial cover for ${post.title}` }] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogBySlug(slug);
  if (!post || !post.guide) notFound();

  const guide = post.guide;
  const intro: GuideBlock[] = [];
  const sections: { id: string; heading: string; blocks: GuideBlock[] }[] = [];

  for (const block of guide.blocks) {
    if (block.kind === 'h2') {
      sections.push({ id: sectionId(block.text), heading: block.text, blocks: [] });
    } else if (sections.length === 0) {
      intro.push(block);
    } else {
      sections[sections.length - 1].blocks.push(block);
    }
  }

  const tocItems: TocItem[] = [];
  let inReferenceSection = false;
  for (const block of guide.blocks) {
    if (block.kind === 'h2') inReferenceSection = /^(references|sources)\b/i.test(block.text.trim());
    if (!inReferenceSection && (block.kind === 'h2' || block.kind === 'h3')) {
      tocItems.push({ id: sectionId(block.text), label: block.text, level: block.kind === 'h2' ? 2 : 3 });
    }
  }

  const topBanner = guide.banners.find((banner) => banner.placement === 'top');
  const middleBanner = guide.banners.find((banner) => banner.placement === 'middle');
  const bottomBanner = guide.banners.find((banner) => banner.placement === 'bottom');
  const commonClausesIndex = sections.findIndex((section) => section.heading.toLowerCase().includes('common clauses'));
  const middleIndex = commonClausesIndex >= 0 ? commonClausesIndex : Math.floor(sections.length / 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { '@type': 'Organization', name: `${site.name} Editorial Team` },
    publisher: { '@type': 'Organization', name: site.name },
    mainEntityOfPage: `https://${site.domain}/blog/${post.slug}`,
    image: post.thumbnail ? `https://${site.domain}${post.thumbnail}` : undefined,
  };

  return (
    <main className="article-page" data-article-template="owner-v2">
      <header className="article-header">
        <div className="article-header-copy">
          <nav className="article-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a><span aria-hidden="true">/</span>
            <a href="/blog">Blog</a><span aria-hidden="true">/</span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <p className="eyebrow">{post.category}</p>
          <h1 id="article-title">{post.title}</h1>
          <p className="article-dek">{post.description}</p>
          <p className="article-byline">
            <span>{site.name} Editorial Team</span>
            <span aria-hidden="true">·</span>
            <span>Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </p>
        </div>
        {post.thumbnail && (
          <figure className="article-hero-media">
            <Image
              src={post.thumbnail}
              alt={`Editorial cover for ${post.title}`}
              fill
              priority
              unoptimized
              sizes="(max-width: 960px) 90vw, 40vw"
            />
          </figure>
        )}
      </header>

      <div className="article-shell article-layout">
        <div className="article-mobile-nav"><MobileToc items={tocItems} /></div>
        <ArticleSidebar items={tocItems} cta={guide.sidebarCta} />
        <article className="article-body" id="article-body" data-article-body="true" aria-labelledby="article-title">
          {intro.length > 0 && <div className="article-intro"><SectionBlocks blocks={intro} /></div>}
          {topBanner && <CtaBanner banner={topBanner} />}
          {sections.map((section, index) => (
            <Fragment key={section.id}>
              <section className="article-section">
                <h2 id={section.id}>{section.heading}</h2>
                <SectionBlocks blocks={section.blocks} />
              </section>
              {index === middleIndex && middleBanner && <CtaBanner banner={middleBanner} />}
            </Fragment>
          ))}
          {bottomBanner && <CtaBanner banner={bottomBanner} />}
        </article>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </main>
  );
}

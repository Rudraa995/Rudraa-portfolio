import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts, getPostBySlug, readingTime } from "@/data/blog";
import { siteConfig } from "@/data/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

// Posts are prerendered via generateStaticParams; opt out of the instant
// navigation check because the dynamic segment is read in the page body.
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [siteConfig.ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    articleSection: post.category,
  };

  return (
    <article className="pt-28 lg:pt-32">
      <div className="shell">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All posts
          </Link>

          <header className="mt-8">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-300">
              {post.category}
            </p>
            <h1 className="mt-4 font-heading text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.04em]">
              {post.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readingTime(post)} min read
              </span>
              <span aria-hidden="true">·</span>
              <span>By {siteConfig.name}</span>
            </div>
            <div className="gradient-line mt-8" aria-hidden="true" />
          </header>

          <div className="mt-10 space-y-6">
            {post.content.map((block, index) =>
              block.type === "quote" ? (
                <blockquote
                  key={index}
                  className="relative rounded-2xl border border-brand-400/25 bg-brand-600/[0.08] px-6 py-5 font-heading text-lg font-medium leading-relaxed text-foreground"
                >
                  <span className="absolute left-0 top-5 h-[calc(100%-2.5rem)] w-1 rounded-full bg-gradient-to-b from-brand-500 to-blue" aria-hidden="true" />
                  {block.text}
                </blockquote>
              ) : (
                <p key={index} className="text-[1.02rem] leading-[1.85] text-muted">
                  {block.text}
                </p>
              ),
            )}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-heading text-base font-semibold">Enjoyed this post?</p>
              <p className="mt-1 text-sm text-muted">Let&apos;s talk about AI, projects or opportunities.</p>
            </div>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-blue px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <section className="section-pad mt-4" aria-labelledby="related-posts">
        <div className="shell">
          <h2 id="related-posts" className="font-heading text-2xl font-semibold sm:text-3xl">
            More from the <span className="text-gradient">blog</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <BlogCard key={item.slug} post={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </article>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  Bug,
  Code2,
  Cpu,
  Lightbulb,
  Rocket,
  Terminal,
} from "lucide-react";
import { readingTime, type BlogIcon, type BlogPost } from "@/data/blog";

const icons: Record<BlogIcon, typeof Cpu> = {
  cpu: Cpu,
  code: Code2,
  lightbulb: Lightbulb,
  bug: Bug,
  rocket: Rocket,
  terminal: Terminal,
};

export function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const Icon = icons[post.icon];

  return (
    <article className="group surface-card card-hover relative flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-600/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-brand-400/25 bg-brand-600/10 text-brand-300">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="font-heading text-3xl font-semibold text-accent/20 transition-colors duration-500 group-hover:text-accent/50">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <p className="mt-5 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-brand-300">
        {post.category}
      </p>
      <h3 className="mt-2 font-heading text-base font-semibold leading-snug tracking-tight">
        <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>

      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <span className="text-[0.68rem] text-muted">{readingTime(post)} min read</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
          Read more
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

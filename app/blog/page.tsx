import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts on AI, machine learning, programming, learning and building projects by Rudraa Khadela.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="pt-24 lg:pt-28">
      <section className="py-12 lg:py-16" aria-labelledby="blog-index-title">
        <div className="shell">
          <Link
            href="/#blog"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div id="blog-index-title">
            <SectionHeading
              as="h1"
              eyebrow="MY THOUGHTS"
              titleLead="Ideas, Code &"
              titleAccent="Perspective"
              description="Thoughts about programming, artificial intelligence, learning, building projects and growing as a developer."
            />
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <li key={post.slug} className="h-full">
                <BlogCard post={post} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

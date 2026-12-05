import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/blog";
import { sectionCopy } from "@/data/site";

export function Blog() {
  return (
    <section id="blog" className="section-pad relative" aria-labelledby="blog-title">
      <div className="shell">
        <div id="blog-title">
          <SectionHeading
            eyebrow={sectionCopy.blog.eyebrow}
            titleLead={sectionCopy.blog.titleLead}
            titleAccent={sectionCopy.blog.titleAccent}
            description={sectionCopy.blog.description}
          />
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <li key={post.slug} className="h-full">
              <BlogCard post={post} index={index} />
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
          >
            Browse all posts
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

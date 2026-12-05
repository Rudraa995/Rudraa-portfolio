import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center px-6 pt-24">
      <div className="max-w-lg text-center">
        <p className="font-heading text-[clamp(4rem,14vw,8rem)] font-semibold leading-none text-gradient">
          404
        </p>
        <h1 className="mt-4 font-heading text-2xl font-semibold sm:text-3xl">This page went exploring.</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to
          something useful.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}

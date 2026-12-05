import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Download,
  Eye,
  FileText,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import {
  certifications,
  education,
  experience,
  resumeHighlights,
  resumeSummary,
  resumeUrl,
  type TimelineEntry,
} from "@/data/resume";
import { sectionCopy, siteConfig } from "@/data/site";

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-6 border-l border-line pl-6">
      {entries.map((entry) => (
        <li key={entry.id} className="relative">
          <span
            className="absolute -left-[1.9rem] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-brand-300">
              {entry.period}
            </span>
            {entry.placeholder ? (
              <span className="rounded-full border border-line bg-white/10 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-muted">
                Add details
              </span>
            ) : null}
          </div>
          <h4 className="mt-1.5 font-heading text-lg font-semibold">{entry.title}</h4>
          <p className="text-sm text-muted">
            {entry.organisation}
            {entry.location ? ` · ${entry.location}` : ""}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
          {entry.tags?.length ? (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-line bg-white/[0.04] px-2 py-1 text-[0.66rem] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function Resume() {
  return (
    <section id="resume" className="section-pad relative" aria-labelledby="resume-title">
      <div className="shell">
        <div id="resume-title">
          <SectionHeading
            eyebrow={sectionCopy.resume.eyebrow}
            titleLead={sectionCopy.resume.titleLead}
            titleAccent={sectionCopy.resume.titleAccent}
            description={sectionCopy.resume.description}
          />
        </div>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="surface-card card-hover relative h-fit min-w-0 overflow-hidden rounded-3xl p-6 sm:p-8 lg:sticky lg:top-28">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-600/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-sm font-bold text-white">
                RK
              </span>
              <div>
                <p className="font-heading text-lg font-semibold">{siteConfig.name}</p>
                <p className="text-xs text-brand-300">{siteConfig.brand}</p>
              </div>
            </div>

            <p className="mt-5 break-words text-sm leading-relaxed text-muted">{resumeSummary}</p>

            <ul className="mt-5 space-y-2.5">
              {resumeHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-muted">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-2.5">
              <a
                href={resumeUrl}
                download="Rudraa_Khadela_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                View Resume
              </a>
            </div>

            <p className="mt-4 break-words text-[0.68rem] leading-relaxed text-muted/70">
              The current PDF is a generated placeholder. Replace{" "}
              <code className="rounded bg-white/[0.06] px-1 py-0.5 text-[0.66rem]">public/resume.pdf</code>{" "}
              with the final resume — the links update automatically.
            </p>
          </aside>

          <div className="space-y-8">
            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                <GraduationCap className="h-5 w-5 text-brand-300" aria-hidden="true" />
                Education
              </h3>
              <div className="mt-5">
                <Timeline entries={education} />
              </div>
            </div>

            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                <FileText className="h-5 w-5 text-brand-300" aria-hidden="true" />
                Experience
              </h3>
              <div className="mt-5">
                <Timeline entries={experience} />
              </div>
            </div>

            <div className="surface-card rounded-3xl p-6 sm:p-7">
              <h3 className="flex items-center gap-2 font-heading text-lg font-semibold">
                <Award className="h-5 w-5 text-brand-300" aria-hidden="true" />
                Certifications
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {certifications.map((certificate) => (
                  <li key={certificate.title}>
                    <a
                      href={certificate.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white/[0.03] p-3 transition-colors duration-300 hover:border-brand-400/50 hover:bg-brand-600/10"
                    >
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-line bg-white/[0.04]">
                        {certificate.type === "image" ? (
                          <Image
                            src={certificate.image}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center text-brand-300">
                            <FileText className="h-6 w-6" aria-hidden="true" />
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold">{certificate.title}</span>
                        <span className="block text-xs text-muted">{certificate.issuer}</span>
                      </span>
                      <ArrowUpRight
                        className="ml-auto h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

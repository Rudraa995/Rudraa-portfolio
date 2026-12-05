import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description?: string;
  align?: "left" | "center";
  /** Use h1 on standalone pages; defaults to h2 inside sections. */
  as?: "h1" | "h2";
  children?: ReactNode;
};

/** Shared section header with the brand gradient accent. */
export function SectionHeading({
  eyebrow,
  titleLead,
  titleAccent,
  description,
  align = "center",
  as: Heading = "h2",
  children,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className={`eyebrow ${centered ? "justify-center" : ""}`}>{eyebrow}</span>
      <Heading className="section-title mt-5">
        {titleLead} <span className="text-gradient">{titleAccent}</span>
      </Heading>
      <div
        className={`mt-6 h-px w-20 bg-accent/60 ${centered ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {description ? (
        <p className={`mt-6 text-base leading-relaxed text-muted sm:text-lg ${centered ? "mx-auto max-w-2xl" : ""}`}>
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}

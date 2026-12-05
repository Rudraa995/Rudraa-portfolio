import {
  Boxes,
  Code2,
  Cpu,
  Database,
  Globe2,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { SkillBar } from "@/components/SkillBar";
import { SkillsMarquee } from "@/components/SkillsMarquee";
import { skillGroups, type SkillIcon } from "@/data/skills";
import { sectionCopy } from "@/data/site";

const groupIcons: Record<SkillIcon, typeof Code2> = {
  code: Code2,
  globe: Globe2,
  database: Database,
  boxes: Boxes,
  cpu: Cpu,
  users: Users,
};

export function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden" aria-labelledby="skills-title">
      <div className="shell">
        <div id="skills-title">
          <SectionHeading
            eyebrow={sectionCopy.skills.eyebrow}
            titleLead={sectionCopy.skills.titleLead}
            titleAccent={sectionCopy.skills.titleAccent}
            description={sectionCopy.skills.description}
          />
        </div>
      </div>

      <div className="mt-12">
        <SkillsMarquee />
      </div>

      <div className="shell mt-12">
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.icon];
            return (
              <article
                key={group.title}
                className={`surface-card card-hover rounded-3xl p-6 sm:p-7 ${
                  group.wide ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-brand-400/25 bg-brand-600/10 text-brand-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold sm:text-lg">{group.title}</h3>
                    <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">{group.subtitle}</p>
                  </div>
                </div>

                <div className={`mt-6 grid gap-x-8 gap-y-5 ${group.wide ? "sm:grid-cols-2" : ""}`}>
                  {group.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

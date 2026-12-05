/**
 * Public profile links. Instagram is intentionally omitted until the real
 * profile URL is available (the old site linked to "#").
 */

export type SocialId = "github" | "linkedin" | "mail";

export type Social = {
  id: SocialId;
  label: string;
  href: string;
  external: boolean;
};

export const socials: Social[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Rudraa995",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rudraa-khadela/",
    external: true,
  },
  {
    id: "mail",
    label: "Email",
    href: "mailto:rrudrakhadela@gmail.com",
    external: false,
  },
];

export const githubProfile = "https://github.com/Rudraa995";
export const githubRepositories = "https://github.com/Rudraa995?tab=repositories";

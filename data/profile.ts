import rawProfile from "./profile.json";

export type ProjectCategory =
  | "Efficient AI"
  | "Quantum"
  | "First Principles"
  | "Systems";

export interface LinkItem {
  label: string;
  url: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  repo: string;
  category: ProjectCategory;
  date: string;
  language: string;
  license?: string;
  tag: string;
  summary: string;
  status: string;
  links: LinkItem[];
}

export interface PublicationItem {
  id: string;
  kind: string;
  title: string;
  authors: string;
  venue: string;
  date: string;
  identifier: string;
  doi: string;
  summary: string;
  links: LinkItem[];
  bibtex: string;
}

export interface WritingItem {
  title: string;
  subtitle: string;
  platform: string;
  date: string;
  image: string;
  url: string;
  description: string;
}

export interface TrackItem {
  number: string;
  title: string;
  duration: string;
  file: string;
  poster: string;
  format: string;
  description: string;
}

export const profile = rawProfile as {
  siteUrl: string;
  name: string;
  location: string;
  role: string;
  founderLine: string;
  year: number;
  updated: string;
  email: string;
  tagline: string;
  summary: string;
  aboutParagraphs: string[];
  epigraph: { quote: string; author: string };
  socials: {
    github: string;
    x: string;
    linkedin: string;
    substack: string;
    huggingface: string;
    compactIntelligence: string;
  };
  images: {
    hero: string;
    terminusHorizon: string;
    cosmosObserver: string;
    observatoryHorizon: string;
    ciMark: string;
  };
  highlights: { label: string; value: string }[];
  featured: {
    id: string;
    date: string;
    org: string;
    title: string;
    subtitle: string;
    description: string;
    specs: { label: string; value: string }[];
    license: string;
    quickstarts: { id: string; label: string; command: string }[];
    links: LinkItem[];
  };
  publications: PublicationItem[];
  projects: ProjectItem[];
  writing: WritingItem[];
  music: {
    title: string;
    subtitle: string;
    year: number;
    tracks: TrackItem[];
  };
};

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Efficient AI",
  "Quantum",
  "First Principles",
  "Systems",
];

export function buildMarkdownSpec(): string {
  const f = profile.featured;
  return `---
name: ${profile.name}
url: ${profile.siteUrl}
location: ${profile.location}
role: ${profile.role}
founder_of: Compact Intelligence (${profile.socials.compactIntelligence})
updated: ${profile.updated}
email: ${profile.email}
github: ${profile.socials.github}
x: ${profile.socials.x}
linkedin: ${profile.socials.linkedin}
substack: ${profile.socials.substack}
huggingface: ${profile.socials.huggingface}
---

# ${profile.name}

> ${profile.tagline}

${profile.aboutParagraphs.join("\n\n")}

## Featured: ${f.title} (${f.org}, ${f.date})

${f.description}

- **Specs:** ${f.specs.map((s) => `${s.label}: ${s.value}`).join(" · ")}
- **License:** ${f.license}
- **Ollama:** \`${f.quickstarts[0].command}\`
- **Links:** ${f.links.map((l) => `[${l.label}](${l.url})`).join(" · ")}

## Publications

${profile.publications
  .map(
    (p) => `### ${p.title}
- **Authors:** ${p.authors}
- **Venue:** ${p.venue} (${p.identifier})
- **DOI:** https://doi.org/${p.doi}
- **Summary:** ${p.summary}`
  )
  .join("\n\n")}

## Selected Projects

${profile.projects
  .map(
    (p) => `### ${p.name}
- **Category:** ${p.category} · **Date:** ${p.date} · **Status:** ${p.status}
- **Repository:** https://github.com/${p.repo}
- **Summary:** ${p.summary}`
  )
  .join("\n\n")}

## Writing

${profile.writing
  .map(
    (w) => `### ${w.title} (${w.platform}, ${w.date})
- **URL:** ${w.url}
- **Description:** ${w.description}`
  )
  .join("\n\n")}

## Synthetic Soundscapes

Route: \`/music\`
${profile.music.tracks
  .map((t) => `- **${t.number}. ${t.title}** (${t.duration}): ${t.file}`)
  .join("\n")}
`;
}

export function buildJsonLdObject() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: profile.siteUrl,
    jobTitle: "Founder, Compact Intelligence",
    email: `mailto:${profile.email}`,
    description: profile.summary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "India",
    },
    founder: {
      "@type": "Organization",
      name: "Compact Intelligence",
      url: profile.socials.compactIntelligence,
      founder: {
        "@type": "Person",
        name: profile.name,
      },
    },
    affiliation: {
      "@type": "Organization",
      name: "Compact Intelligence",
      url: profile.socials.compactIntelligence,
    },
    sameAs: [
      profile.socials.github,
      profile.socials.x,
      profile.socials.linkedin,
      profile.socials.substack,
      profile.socials.huggingface,
      profile.socials.compactIntelligence,
    ],
    knowsAbout: [
      "Efficient Machine Learning",
      "Small Language Models",
      "Quantization and Ternary Networks",
      "Quantum Algorithms",
      "State Space Models",
    ],
    hasPart: [
      {
        "@type": "SoftwareSourceCode",
        name: profile.featured.title,
        description: profile.featured.subtitle,
        codeRepository: "https://github.com/varun29-git/terminus-1",
        url: "https://huggingface.co/compactintelligence-ai/Terminus-1",
      },
      ...profile.publications.map((p) => ({
        "@type": "ScholarlyArticle",
        name: p.title,
        author: p.authors.split(", "),
        sameAs: `https://doi.org/${p.doi}`,
      })),
    ],
  };
}

export function buildPlainTextSpec(): string {
  const f = profile.featured;
  return `${profile.name.toUpperCase()} (${profile.location})
${profile.role}
${profile.siteUrl} | ${profile.email}
GitHub: ${profile.socials.github}
X: ${profile.socials.x}
LinkedIn: ${profile.socials.linkedin}
Substack: ${profile.socials.substack}

${profile.summary}

FEATURED: ${f.title} (${f.org}, ${f.date})
${f.description}
Ollama: ${f.quickstarts[0].command}
Demo: ${f.links[0].url}

PUBLICATIONS
${profile.publications
  .map(
    (p, i) => `${i + 1}. ${p.title}
   ${p.authors} | ${p.venue}
   DOI: https://doi.org/${p.doi}`
  )
  .join("\n\n")}

PROJECTS (${profile.projects.length})
${profile.projects
  .map(
    (p, i) => `${i + 1}. ${p.name} [${p.category}] | https://github.com/${p.repo}
   ${p.summary}`
  )
  .join("\n\n")}

WRITING
${profile.writing
  .map((w, i) => `${i + 1}. ${w.title} (${w.platform}, ${w.date}) | ${w.url}`)
  .join("\n")}
`;
}

export function buildMusicMarkdownSpec(): string {
  return `---
title: ${profile.music.title}
creator: ${profile.name}
year: ${profile.music.year}
route: /music
---

# ${profile.music.title}

${profile.music.subtitle}

${profile.music.tracks
  .map(
    (t) => `## ${t.number}. ${t.title} (${t.duration})
- **Stream:** ${profile.siteUrl}${t.file}
- **Poster:** ${profile.siteUrl}${t.poster}
- **Format:** ${t.format}
- **Notes:** ${t.description}`
  )
  .join("\n\n")}
`;
}

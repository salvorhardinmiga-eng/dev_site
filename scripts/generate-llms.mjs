import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const profile = JSON.parse(
  fs.readFileSync(path.join(root, "data/profile.json"), "utf8")
);

const f = profile.featured;

const llmsTxt = `# ${profile.name}

> ${profile.tagline}

${profile.summary}

## Featured
- [Terminus 1](https://github.com/varun29-git/terminus-1): ${f.subtitle} (${f.org}, ${f.date}).
- [Live Demo](https://huggingface.co/spaces/Salvor-Hardin/Terminus-1)
- [Release Post](https://compactintelligence.in/blog/terminus-1)

## Publications
${profile.publications
  .map(
    (p) => `- [${p.title}](https://doi.org/${p.doi}): ${p.venue} (${p.identifier})`
  )
  .join("\n")}

## Projects
${profile.projects
  .map((p) => `- [${p.name}](https://github.com/${p.repo}): ${p.summary}`)
  .join("\n")}

## Writing
${profile.writing
  .map((w) => `- [${w.title}](${w.url}) (${w.platform}, ${w.date})`)
  .join("\n")}

## Endpoints
- Full text: ${profile.siteUrl}/llms-full.txt
- Machine view: ${profile.siteUrl}/?mode=machine
- Audio catalog: ${profile.siteUrl}/music?mode=machine
`;

const llmsFullTxt = `---
name: ${profile.name}
url: ${profile.siteUrl}
location: ${profile.location}
role: ${profile.role}
updated: ${profile.updated}
email: ${profile.email}
github: ${profile.socials.github}
x: ${profile.socials.x}
linkedin: ${profile.socials.linkedin}
substack: ${profile.socials.substack}
huggingface: ${profile.socials.huggingface}
organization: ${profile.socials.compactIntelligence}
---

# ${profile.name}

> ${profile.tagline}

${profile.aboutParagraphs.join("\n\n")}

## Featured: ${f.title} (${f.org}, ${f.date})

${f.description}

- Specs: ${f.specs.map((s) => `${s.label}: ${s.value}`).join(" | ")}
- License: ${f.license}
- Ollama: ${f.quickstarts[0].command}
- llama.cpp: ${f.quickstarts[1].command}
${f.links.map((l) => `- ${l.label}: ${l.url}`).join("\n")}

## Publications

${profile.publications
  .map(
    (p) => `### ${p.title}
- Authors: ${p.authors}
- Venue: ${p.venue} | ${p.identifier} | DOI: https://doi.org/${p.doi}
- Summary: ${p.summary}`
  )
  .join("\n\n")}

## Projects

${profile.projects
  .map(
    (p) => `### ${p.name}
- Category: ${p.category} | Date: ${p.date} | Status: ${p.status}
- Repository: https://github.com/${p.repo}
- Summary: ${p.summary}`
  )
  .join("\n\n")}

## Writing

${profile.writing
  .map(
    (w) => `### ${w.title}
- Subtitle: ${w.subtitle}
- Platform: ${w.platform} | Date: ${w.date}
- URL: ${w.url}
- Description: ${w.description}`
  )
  .join("\n\n")}

## Synthetic Soundscapes (/music)

${profile.music.tracks
  .map(
    (t) => `### ${t.number}. ${t.title} (${t.duration})
- File: ${profile.siteUrl}${t.file}
- Notes: ${t.description}`
  )
  .join("\n\n")}
`;

fs.writeFileSync(path.join(root, "public/llms.txt"), llmsTxt, "utf8");
fs.writeFileSync(path.join(root, "public/llms-full.txt"), llmsFullTxt, "utf8");
console.log("Generated public/llms.txt and public/llms-full.txt");

import { Cloud, Code2, Server, PanelsTopLeft, Database, BrainCircuit, KeyRound, Wrench, Map, Search, Globe, Network, FolderSearch, ListFilter, ScanSearch, Braces, type LucideIcon } from "lucide-react";
import { SiDocker, SiJavascript, SiNextdotjs, SiNodedotjs, SiOpenjdk, SiPython, SiC, SiCplusplus, SiReact, SiTailwindcss, SiExpress, SiMongodb, SiVercel, SiPostgresql, SiTypescript, SiGit, SiGithub, SiPostman, SiPrisma, SiFastapi, SiGnubash, SiBurpsuite, SiWireshark, SiMetasploit, SiOwasp } from "react-icons/si";
import { TbBrandPowershell } from "react-icons/tb";
import type { IconType } from "react-icons";
import type { SkillCategory } from "@/data/skills";

const categoryIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  Frontend: PanelsTopLeft,
  Backend: Server,
  Databases: Database,
  "ORM and ODM": Database,
  "AI and Machine Learning": BrainCircuit,
  Authentication: KeyRound,
  "Development Tools": Wrench,
  "Cloud and Services": Cloud,
  "Specialized Technologies": Map,
  Scripting: Code2,
  Reconnaissance: Search,
  "Security tools": Wrench,
  "Security knowledge": Globe,
};

// Presentation stays separate from the centralized technology lists.
const skillIcons: Record<string, [IconType | LucideIcon, string]> = {
  JavaScript: [SiJavascript, "#f7df1e"],
  TypeScript: [SiTypescript, "#3178c6"],
  Python: [SiPython, "#3776ab"],
  Java: [SiOpenjdk, "#ed8b00"],
  C: [SiC, "#00599c"],
  "C++": [SiCplusplus, "#fecaca"],
  React: [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs, "#ffffff"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  "Node.js": [SiNodedotjs, "#68a063"],
  FastAPI: [SiFastapi, "#67e8f9"],
  "Express.js": [SiExpress, "#fde047"],
  MongoDB: [SiMongodb, "#86efac"],
  PostgreSQL: [SiPostgresql, "#67e8f9"],
  Docker: [SiDocker, "#2496ed"],
  Vercel: [SiVercel, "#ffffff"],
  Git: [SiGit, "#f05032"],
  GitHub: [SiGithub, "#a1a1aa"],
  Postman: [SiPostman, "#ff6c37"],
  Prisma: [SiPrisma, "#5a67d8"],
  Bash: [SiGnubash, "#f7df1e"],
  PowerShell: [TbBrandPowershell, "#5391fe"],
  Nmap: [Network, "#60a5fa"],
  Shodan: [Search, "#f87171"],
  Gobuster: [FolderSearch, "#818cf8"],
  ffuf: [ListFilter, "#cbd5e1"],
  Subfinder: [Network, "#34d399"],
  "Burp Suite": [SiBurpsuite, "#fb923c"],
  Wireshark: [SiWireshark, "#60a5fa"],
  SQLmap: [Database, "#cbd5e1"],
  Nuclei: [ScanSearch, "#34d399"],
  Metasploit: [SiMetasploit, "#f87171"],
  "OWASP Top 10": [SiOwasp, "#f87171"],
  "SQL Injection": [Database, "#60a5fa"],
  XSS: [Code2, "#facc15"],
  "IDOR/BOLA": [KeyRound, "#fb923c"],
  "API Security": [Braces, "#34d399"],
};

export function getSkillIcon(name: string, fallback: LucideIcon = Code2) {
  const [Icon, color] = skillIcons[name] ?? [fallback, undefined];
  return <Icon className="text-xl" style={{ color }} />;
}

export function getSkillSections(categories: SkillCategory[]) {
  return categories.map(({ name, skills }) => {
    const icon = categoryIcons[name] ?? Code2;
    return {
      id: name.toLowerCase().replaceAll(" ", "-"),
      label: name,
      title: name,
      icon,
      cards: skills.map(skill => ({ name: skill.name, icon: getSkillIcon(skill.name, icon) })),
    };
  });
}

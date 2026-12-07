export interface Skill {
  name: string;
  proficiency?: "beginner" | "intermediate" | "advanced" | "expert";
  relatedProjects?: string[];
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

function category(name: string, names: string[]): SkillCategory {
  return { name, skills: names.map(name => ({ name })) };
}

export const skillsCategories: SkillCategory[] = [
  category("Programming", ["JavaScript", "TypeScript", "Python", "Java", "C", "C++"]),
  category("Frontend", ["React", "Next.js", "Tailwind CSS", "Vite"]),
  category("Backend", ["Node.js", "Express.js", "FastAPI", "REST APIs"]),
  category("Databases", ["PostgreSQL", "MongoDB", "MySQL", "IndexedDB"]),
  category("ORM and ODM", ["Prisma", "Mongoose"]),
  category("AI and Machine Learning", ["PyTorch", "PaddleOCR", "CNN", "BiGRU", "CTC", "OCR"]),
  category("Authentication", ["Auth0", "OAuth", "JWT", "Session-based Authentication"]),
  category("Development Tools", ["Git", "GitHub", "Postman", "Linux", "Docker", "pnpm"]),
  category("Cloud and Services", ["Vercel", "Cloudinary", "Render", "Resend"]),
  category("Specialized Technologies", ["MapLibre", "OSRM", "Tone.js", "ExcelJS", "i18next"]),
];

export const securitySkillCategories: SkillCategory[] = [
  category("Scripting", ["Python", "JavaScript", "Bash", "PowerShell"]),
  category("Reconnaissance", ["Nmap", "Shodan", "Gobuster", "ffuf", "Subfinder", "Netcat"]),
  category("Security tools", ["Burp Suite", "Wireshark", "SQLmap", "Nuclei", "Metasploit", "Hydra", "SecLists"]),
  category("Security knowledge", ["OWASP Top 10", "SQL Injection", "XSS", "IDOR/BOLA", "API Security", "Vulnerability Assessment", "Network Security", "Web Penetration Testing"]),
];

export function getSkillsByCategory(categoryName: string): Skill[] {
  return skillsCategories.find(c => c.name.toLowerCase() === categoryName.toLowerCase())?.skills ?? [];
}

export function getAllSkills(): Skill[] {
  return skillsCategories.flatMap(c => c.skills);
}

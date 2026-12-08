export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  { id: "languages", title: "Languages", description: "Programming and markup", skills: ["C", "C#", "C++", "HTML5", "CSS3", "Java", "JavaScript", "Kotlin", "Python", "Rust", "TypeScript"] },
  { id: "frameworks", title: "Frameworks & libraries", description: "Building for the web", skills: ["Next.js", "Node.js", "React", "Tailwind CSS", "Three.js", "Vite"] },
  { id: "cloud", title: "Cloud & hosting", description: "Infrastructure and deployment", skills: ["AWS", "Azure", "Cloudflare", "Firebase", "Google Cloud", "Vercel", "Netlify", "Oracle"] },
  { id: "databases", title: "Databases", description: "Data and backend services", skills: ["Firebase", "MongoDB", "MySQL", "Supabase"] },
  { id: "creative", title: "Design & creative", description: "Visual design and production", skills: ["Adobe", "After Effects", "Adobe Fonts", "Illustrator", "Lightroom", "Photoshop", "Premiere Pro", "Canva", "Dribbble", "Figma", "GIMP", "Krita"] },
  { id: "tools", title: "Developer tools", description: "Workflow and utilities", skills: ["Git", "Gradle", "Meta", "Portfolio", "Swagger", "Raspberry Pi"] },
  { id: "ecosystems", title: "Platforms & ecosystems", description: "Games, hardware and creative platforms", skills: ["Minecraft Java", "Fabric", "AMD", "Epic Games", "NVIDIA", "PlayStation Network", "Riot Games", "Steam", "Ubisoft", "Unreal Engine", "Unity", "Uber", "Xbox"] },
];

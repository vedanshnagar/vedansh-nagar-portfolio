export interface TechStackCategory {
  id: string;
  title: string;
  description: string;
  technologies: string[];
}

export const techStack: TechStackCategory[] = [
  { id: "languages", title: "Languages", description: "Programming and markup", technologies: ["C", "C#", "C++", "CSS3", "HTML5", "Java", "JavaScript", "Kotlin", "Python", "Rust", "TypeScript"] },
  { id: "frameworks", title: "Frameworks & libraries", description: "Building for the web", technologies: ["Next.js", "Node.js", "React", "Tailwind CSS", "Three.js", "Vite"] },
  { id: "cloud", title: "Cloud & hosting", description: "Infrastructure and deployment", technologies: ["AWS", "Azure", "Cloudflare", "Google Cloud", "Vercel", "Netlify", "Oracle"] },
  { id: "databases", title: "Databases", description: "Data and backend services", technologies: ["Firebase", "MongoDB", "MySQL", "Supabase"] },
  { id: "creative", title: "Design & creative", description: "Visual design and production", technologies: ["Adobe", "After Effects", "Adobe Fonts", "Illustrator", "Lightroom", "Photoshop", "Premiere Pro", "Canva", "Dribbble", "Figma", "GIMP", "Krita"] },
  { id: "tools", title: "Developer tools", description: "Workflow and utilities", technologies: ["Git", "Gradle", "Meta", "Portfolio", "Swagger", "Raspberry Pi"] },
  { id: "platforms", title: "Platforms & ecosystems", description: "Games, hardware and creative platforms", technologies: ["Minecraft Java", "Fabric", "AMD", "Epic Games", "NVIDIA", "PlayStation Network", "Riot Games", "Steam", "Ubisoft", "Unreal Engine", "Unity", "Uber", "Xbox"] },
];

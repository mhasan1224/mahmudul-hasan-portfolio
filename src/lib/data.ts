/**
 * Single source of truth for all portfolio content.
 *
 * HOW TO UPDATE YOUR SITE:
 * - Edit this file to change your name, bio, skills, projects, or links.
 * - No other files need to change for content updates.
 *
 * HONESTY RULE: Never invent experience, metrics, or achievements.
 * Only include real projects, real skills, and honest descriptions.
 */

import type { SiteConfig, SkillGroup, Project, SocialLink } from "@/types";

// ─── Site Configuration ───────────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: "Mahmudul Hasan",
  role: "JUNIOR FULL STACK DEVELOPER",
  location: "Gazipur, Bangladesh",
  email: "mhassan.merit@gmail.com",
  github: "https://github.com/mhasan1224",
  linkedin: "https://linkedin.com/in/mahmudul-hasan-oasel",
  resumePath: "/documents/Mahmudul-Hasan-Resume.pdf",
  bio: [
    "I'm a Junior Full Stack Developer based in Gazipur, Bangladesh, focused on building responsive, user-friendly, and functional web applications.",

    "I work with React, Next.js, TypeScript, and Tailwind CSS for frontend development, and use Node.js, Express.js, and MongoDB to build backend services and REST APIs.",

    "I enjoy solving real-world problems, learning new technologies, and building practical applications while continuously improving my development skills.",
  ],
    currentlyLearning: [
    "Advanced Next.js",
    "Backend Development",
    "REST API Design",
    "Database Management",
  ],
};

// ─── Social Links ─────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: "Github",
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: "Linkedin",
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: "Mail",
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────


export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend Development",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    label: "Backend Development",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs" },
    ],
  },
  {
    label: "Database",
    skills: [
      { name: "MongoDB" },
      { name: "Mongoose" },
    ],
  },
  {
    label: "Tools & Workflow",
    skills: [
      { name: "Git & GitHub" },
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Figma (Basics)" },
      { name: "npm / pnpm" },
      { name: "Vercel" },
    ],
  },
];


// ─── Projects ─────────────────────────────────────────────────────────────────
//
// Add your real GitHub projects here.
// Leave liveUrl undefined if the project is not deployed.
//
// Placeholder projects are included to demonstrate the layout.
// Replace them with your own work before publishing.

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Features a dark navy theme, smooth animations, and a focus on accessibility and performance.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/mhasan1224/mahmudul-hasan-portfolio",
    liveUrl: "https://mahmudul-hasan-portfolio-one.vercel.app/",
  },
  {
    title: "GearUp — Equipment Rental Platform",
    description:
      "A full-stack equipment rental platform where customers can browse and rent equipment, owners can manage listings, and administrators can oversee platform activities. Includes role-based authentication, rental booking, Stripe payment integration, and RESTful APIs.",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Better Auth",
      "Stripe",
    ],
    liveUrl: "https://gearup-client-iota.vercel.app/",
    clientGithubUrl: "https://github.com/mhasan1224/gearup-client",
    serverGithubUrl: "https://github.com/mhasan1224/gearup-server",
  },
  {
    title: "Kindora — Community Event Management",
    description:
      "A full-stack community event management application that allows users to discover, create, join, and manage events. Built with Next.js, Node.js, Express.js, MongoDB, and RESTful APIs.",
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Better Auth",
    ],
    liveUrl: "https://kindora-frontend-five.vercel.app/",
    clientGithubUrl: "https://github.com/mhasan1224/kindora-client",
    serverGithubUrl: "https://github.com/mhasan1224/kindora-server",
  },
];

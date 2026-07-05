export interface Project {
  title: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: "Direct Debit Pro",
    description:
      "Payment management platform supporting subscription-based and one-time payments using Direct Debit, PayPal, and Stripe with a responsive admin panel.",
    techStack: ["Next.js", "Redux Toolkit", "Material UI", "Stripe", "PayPal"],
  },
  {
    title: "Multi-Tenant Admin Platform",
    description:
      "Centralized multi-tenant platform with tenant hierarchies, data models, and migrations to manage multiple products through a unified admin system.",
    techStack: ["React.js", "Next.js", "Python", "Django", "PostgreSQL"],
  },
  {
    title: "Virtual Classroom Application",
    description:
      "Real-time virtual classroom with scheduling, live sessions, and collaborative features for online education.",
    techStack: ["React.js", "Node.js", "Express.js", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Logistics Platform",
    description:
      "End-to-end logistics management system with route optimization, order tracking, and real-time updates.",
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
];

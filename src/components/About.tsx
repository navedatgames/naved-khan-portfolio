"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Briefcase, Code2, Building2 } from "lucide-react";

const stats = [
  { icon: Briefcase, value: "4+", label: "Years Experience" },
  { icon: Code2, value: "20+", label: "Technologies" },
  { icon: Building2, value: "2", label: "Companies" },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="About Me" subtitle="A brief introduction" />

        <div className="grid md:grid-cols-3 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-4"
          >
            <p className="text-muted leading-relaxed">
              I&apos;m a Software Engineer with over 4 years of hands-on
              experience in building production-ready web applications. My
              expertise spans across frontend technologies like React.js,
              Next.js, and TypeScript, along with backend development using
              Node.js, Express.js, Python, and Django.
            </p>
            <p className="text-muted leading-relaxed">
              I&apos;ve worked on diverse projects including payment management
              platforms, multi-tenant systems, scheduling tools, logistics
              platforms, and virtual classrooms. I specialize in payment gateway
              integrations (Stripe, PayPal, Razorpay), building scalable
              architectures, and delivering performant user interfaces.
            </p>
            <p className="text-muted leading-relaxed">
              Currently working as an SDE-II at CreateBytes, where I lead
              frontend development and technical SEO initiatives, contributing to
              measurable improvements in performance and organic growth.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-surface border border-white/5"
              >
                <div className="p-3 rounded-lg bg-accent/10">
                  <stat.icon size={24} className="text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

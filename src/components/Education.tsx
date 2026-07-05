"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "Galgotias University, Greater Noida",
    period: "Jul 2018 – Jul 2022",
  },
  {
    degree: "Senior Secondary (XII)",
    institution: "Lucknow Public Schools and Colleges, Lucknow",
    period: "Apr 2016 – May 2018",
  },
];

const certifications = [
  {
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Education & Certifications"
          subtitle="Academic background and credentials"
        />

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-6">
              <GraduationCap size={20} className="text-accent" />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-surface border border-white/5"
                >
                  <h4 className="font-semibold mb-1">{edu.degree}</h4>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  <p className="text-xs text-muted mt-1">{edu.period}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold mb-6">
              <Award size={20} className="text-accent" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-5 rounded-xl bg-surface border border-white/5"
                >
                  <h4 className="font-semibold mb-1">{cert.title}</h4>
                  <p className="text-sm text-accent">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

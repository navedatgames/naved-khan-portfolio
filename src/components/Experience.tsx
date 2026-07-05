"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { MapPin, Calendar } from "lucide-react";
import { experiences } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey"
        />

        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent-secondary/50 to-transparent md:-translate-x-px" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative pl-8 md:pl-0 mb-12 last:mb-0 ${
                index % 2 === 0
                  ? "md:pr-[calc(50%+2rem)] md:text-right"
                  : "md:pl-[calc(50%+2rem)]"
              }`}
            >
              <div
                className={`absolute top-1 w-3 h-3 rounded-full bg-accent border-2 border-background ${
                  index % 2 === 0
                    ? "left-[-5px] md:left-auto md:right-[calc(50%-5px)]"
                    : "left-[-5px] md:left-[calc(50%-5px)]"
                }`}
              />

              <div className="p-6 rounded-xl bg-surface border border-white/5 hover:border-accent/20 transition-colors">
                <h3 className="text-lg font-bold mb-1">{exp.title}</h3>
                <div
                  className={`flex items-center gap-4 text-sm text-accent mb-1 ${
                    index % 2 === 0 ? "md:justify-end" : ""
                  }`}
                >
                  <span>{exp.company}</span>
                </div>
                <div
                  className={`flex items-center gap-4 text-xs text-muted mb-4 ${
                    index % 2 === 0 ? "md:justify-end" : ""
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} />
                    {exp.location}
                  </span>
                </div>
                <ul
                  className={`space-y-2 text-sm text-muted ${
                    index % 2 === 0 ? "md:text-right" : ""
                  }`}
                >
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="leading-relaxed">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

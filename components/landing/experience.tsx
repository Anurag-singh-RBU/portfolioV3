"use client";

import { experienceConfig, experienceSectionConfig } from "@/config/experience";
import { motion } from "motion/react";
import Image from "next/image";

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

export function Experience() {
  if (!enabledExperience.length) {
    return null;
  }

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">{experienceSectionConfig.title}</h2>
      <div className="divide-y divide-border/60">
        {enabledExperience.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: idx * 0.05 }}
            className="px-6"
          >
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_12rem]">
              <div className="flex size-10 items-center justify-center">
                {item.logo ? (
                  <Image
                    src={item.logo}
                    alt={`${item.company} logo`}
                    width={40}
                    height={40}
                    className="size-9 object-contain"
                  />
                ) : (
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.company.slice(0, 2)}
                  </span>
                )}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="text-sm font-medium text-foreground">
                    {item.company}
                  </h3>
                  {item.employmentType && (
                    <span className="text-xs text-muted-foreground">
                      {item.employmentType}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.role}
                </p>
              </div>
              <div className="col-start-2 text-left sm:col-start-auto sm:text-right">
                <p className="font-mono text-xs text-muted-foreground">
                  {item.period}
                </p>
                {item.location && (
                  <p className="mt-1 text-xs text-muted-foreground/80 font-mono">
                    {item.location}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

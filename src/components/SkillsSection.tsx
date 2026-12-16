"use client";

import { useState } from "react";
import SectionHeader from "@/components/SectionHeader";
import { skillCategories } from "@/data/skills";
import type { SkillItem } from "@/data/types";

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);
  const [pinnedSkill, setPinnedSkill] = useState<SkillItem | null>(null);

  const activeSkill = hoveredSkill ?? pinnedSkill;

  return (
    <section id="skills">
      <SectionHeader command="Read" arg="skills.md" heading="/skills" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="text-primary" aria-hidden="true">
                #{" "}
              </span>
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const isPinned = pinnedSkill?.name === skill.name;
                const isActive = activeSkill?.name === skill.name;

                return (
                  <button
                    key={skill.name}
                    type="button"
                    aria-pressed={isPinned}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(skill)}
                    onBlur={() => setHoveredSkill(null)}
                    onClick={() =>
                      setPinnedSkill((prev) => (prev?.name === skill.name ? null : skill))
                    }
                    className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${
                      isPinned
                        ? "border-primary bg-primary text-primary-foreground font-semibold"
                        : isActive
                          ? "border-primary/70 bg-primary/15 text-foreground"
                          : "border-border bg-secondary/70 text-foreground hover:border-primary/60"
                    }`}
                  >
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div
        aria-live="polite"
        className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-card px-4 py-3 text-xs"
      >
        <span className="select-none font-semibold text-primary" aria-hidden="true">
          &gt;
        </span>
        {activeSkill ? (
          <p className="text-muted-foreground">
            <span className="font-semibold text-foreground">{activeSkill.name}</span> —{" "}
            {activeSkill.usage}
          </p>
        ) : (
          <p className="text-muted-foreground">
            Hover or tap a skill to see where I used it.
          </p>
        )}
      </div>
    </section>
  );
}

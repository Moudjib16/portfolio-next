interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  command?: string;
  arg?: string;
}

const DEFAULT_TELEMETRY: Record<string, { index: string; eyebrow: string; title: string }> = {
  about: { index: "01", eyebrow: "PROFILE", title: "Profile" },
  experience: { index: "02", eyebrow: "INFRASTRUCTURE", title: "Infrastructure & Experience" },
  projects: { index: "03", eyebrow: "SYSTEMS & SECURITY", title: "Systems & Security" },
  labs: { index: "04", eyebrow: "LABS & RESEARCH", title: "Labs & Research" },
  skills: { index: "05", eyebrow: "TOOLCHAIN", title: "Toolchain" },
  education: { index: "06", eyebrow: "EDUCATION", title: "Education" },
  contact: { index: "07", eyebrow: "CONTACT", title: "Contact" },
};

export default function SectionHeader({
  index,
  eyebrow,
  heading,
  subtitle,
}: SectionHeaderProps) {
  const normalizedKey = heading.replace(/^\/+/, "").trim().toLowerCase();
  const preset = DEFAULT_TELEMETRY[normalizedKey];

  const resolvedIndex = index ?? preset?.index ?? "00";
  const resolvedEyebrow = eyebrow ?? preset?.eyebrow ?? normalizedKey.toUpperCase();
  const resolvedHeading = heading.startsWith("/") && preset ? preset.title : heading;

  return (
    <div className="mb-8">
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] uppercase">
        <span className="h-1.5 w-1.5 rounded-[2px] bg-primary" aria-hidden="true" />
        <span className="font-semibold text-primary">{resolvedIndex}</span>
        <span className="text-muted-foreground/50" aria-hidden="true">
          {"//"}
        </span>
        <span className="text-muted-foreground">{resolvedEyebrow}</span>
        <span className="hidden h-px max-w-[96px] flex-1 bg-border/80 sm:block" aria-hidden="true" />
      </div>
      <h2 className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {resolvedHeading}
      </h2>
      {subtitle ? (
        <p className="mt-2.5 max-w-2xl font-sans text-sm leading-relaxed text-muted-foreground">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

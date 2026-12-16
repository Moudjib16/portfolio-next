interface SectionHeaderProps {
  command: string;
  arg: string;
  heading: string;
  subtitle?: string;
}

export default function SectionHeader({ command, arg, heading, subtitle }: SectionHeaderProps) {
  const cleanHeading = heading.startsWith("/") ? heading.slice(1) : heading;

  return (
    <div className="mb-8">
      <p className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
        <span className="text-primary" aria-hidden="true">
          ●
        </span>
        <span>
          <strong className="font-semibold text-foreground">{command}</strong>{" "}
          <span>({arg})</span>
        </span>
      </p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        <span className="text-primary" aria-hidden="true">
          /
        </span>
        {cleanHeading}
      </h2>
      {subtitle ? (
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{subtitle}</p>
      ) : null}
    </div>
  );
}

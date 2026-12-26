import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border/70 bg-bg-deep/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] border border-primary/60 bg-card font-mono text-[10px] font-bold text-primary"
          >
            {profile.monogram}
          </span>
          <p className="font-mono text-[11px] text-card-foreground">
            {profile.name} · {profile.location}
          </p>
        </div>

        <p className="flex items-center gap-2 font-mono text-[11px]">
          <span>Press</span>
          <kbd className="rounded-[3px] border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
            Ctrl+K
          </kbd>
          <span>or</span>
          <kbd className="rounded-[3px] border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
            /
          </kbd>
          <span>to jump, filter, or switch theme</span>
        </p>
      </div>
    </footer>
  );
}

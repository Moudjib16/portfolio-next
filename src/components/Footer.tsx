import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded border border-border bg-card font-mono text-[10px] font-bold text-primary"
          >
            {profile.monogram}
          </span>
          <p className="font-sans">
            {profile.name} · {profile.location}
          </p>
        </div>

        <p className="flex items-center gap-2 font-mono text-[11px]">
          <span>Press</span>
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
            Ctrl+K
          </kbd>
          <span>or</span>
          <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-foreground">
            /
          </kbd>
          <span>to jump or filter</span>
        </p>
      </div>
    </footer>
  );
}

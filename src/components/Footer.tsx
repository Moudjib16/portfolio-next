import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-3 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p className="flex items-center gap-2">
          <span>press</span>
          <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 text-[11px] text-foreground">
            /
          </kbd>
          <span>to open the command prompt</span>
        </p>
      </div>
    </footer>
  );
}

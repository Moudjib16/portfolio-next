import { profile } from "@/content/portfolio";

export default function Footer({ builtWith }: { builtWith: string }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p>
          © {profile.year} {profile.name}
        </p>
        <p>{builtWith}</p>
      </div>
    </footer>
  );
}

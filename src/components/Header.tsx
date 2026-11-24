import { nav, profile } from "@/content/portfolio";

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell">
        <a className="wordmark" href="#main">
          {profile.name}
        </a>
        <nav className="site-nav" aria-label="Sections">
          <ul>
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

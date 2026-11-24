import { nav, profile } from "@/content/portfolio";

export default function Header() {
  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header className="site-header">
        <div className="shell">
          <a className="wordmark" href="#top">
            <span className="wordmark-dot" aria-hidden="true" />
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
    </>
  );
}

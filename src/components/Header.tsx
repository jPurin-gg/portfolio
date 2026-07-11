const links = [
  ["FitLog", "#fitlog"],
  ["経験", "#sprix"],
  ["研究", "#research"],
  ["連絡", "#contact"]
] as const;

export function Header({ name, handle }: { name: string; handle: string }) {
  return (
    <header className="site-header">
      <div className="page-shell nav">
        <a className="brand" href="#top" aria-label={`${name} のトップへ`}>
          {name}
          <span>@{handle}</span>
        </a>
        <nav className="nav-links" aria-label="メインナビゲーション">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

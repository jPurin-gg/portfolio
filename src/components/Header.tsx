const links = [
  ["技術実績", "#work"],
  ["学歴", "#education"],
  ["就業・インターン", "#experience"],
  ["技術", "#skills"],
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

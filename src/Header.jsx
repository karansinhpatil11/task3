export default function Header({ brand, links }) {
  return (
    <header className="wrap hdr">
      <a href="#top" className="logo">{brand}</a>
      <nav className="nav" aria-label="Main">
        {links.map((l) => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>
    </header>
  );
}

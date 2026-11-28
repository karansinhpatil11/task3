export default function Footer({ brand, year, links }) {
  return (
    <footer className="ftr">
      <div className="wrap">
        <span>© {year} {brand}</span>
        <nav aria-label="Footer">
          {links.map((l) => (
            <a key={l.label} href={l.href}>{l.label}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

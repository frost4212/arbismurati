export function Footer({ person }: { person: { name: string } }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {person.name}</span>
        <a className="text-link" href="#top">Back to top</a>
      </div>
    </footer>
  );
}

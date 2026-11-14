const links = [
  { href: "mailto:berh3n@gmail.com", label: "Email" },
  { href: "https://github.com/berhancodes", label: "GitHub" },
  { href: "https://www.linkedin.com/in/a-berhan-7158a5278", label: "LinkedIn" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-3 px-4 pb-12 pt-8 text-sm font-bold text-muted-ink sm:flex-row sm:px-6">
      <span>© {currentYear} Berhan</span>
      <nav aria-label="Footer" className="flex gap-5">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="transition-colors hover:text-ink"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;

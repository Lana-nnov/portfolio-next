import { profile } from "../data/profile";

const links = [
  { href: "#projects", label: "Работы" },
  { href: "#about", label: "Обо мне" },
  { href: "#skills", label: "Навыки" },
  { href: "#experience", label: "Опыт" },
  { href: "#contacts", label: "Контакты" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__name" href="#hero">
          {profile.name}
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          {links.map((link) => (
            <a key={link.href} className="site-nav__link" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
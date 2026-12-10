import { MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'case-studies', label: 'Case studies' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'writing', label: 'Writing' },
];

export function Header({ theme, onToggleTheme, onNavigateSection }: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="container header-inner">
        <a
          href="#top"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            onNavigateSection('top');
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            FA
          </span>
          <span className="brand-name">Florin Andreas</span>
        </a>

        <div className="header-right">
          <nav className="primary-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="nav-link"
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateSection(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}

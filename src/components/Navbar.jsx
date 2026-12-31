import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useTheme } from './ThemeProvider';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Me', to: '/about/' },
  { label: 'Education', to: '/education/' },
  { label: 'Skills & Services', to: '/skills/' },
  { label: 'Projects', to: '/projects/' },
  { label: 'Contact', to: '/contact/' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const normalizedPath = pathname === '/'
      ? '/'
      : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;
    const routeLink = links.find(({ to }) => to === normalizedPath)?.to ?? '/';
    setActiveLink(routeLink);
    if (routeLink !== '/' || !('IntersectionObserver' in window)) return undefined;

    const observeSections = () => {
      observer?.disconnect();
      const activationLine = (window.matchMedia('(max-width: 700px)').matches ? 76 : 86) + 18;
      const bottomInset = Math.max(0, window.innerHeight - activationLine - 1);
      observer = new IntersectionObserver((entries) => {
        const activeEntry = entries.find((entry) => entry.isIntersecting);
        const nextLink = activeEntry?.target.dataset.route;
        if (nextLink) setActiveLink(nextLink);
      }, {
        rootMargin: `-${activationLine}px 0px -${bottomInset}px 0px`,
        threshold: 0,
      });

      links.forEach(({ to }) => {
        const sectionId = to === '/' ? 'home-section' : `${to.replaceAll('/', '')}-section`;
        const section = document.getElementById(sectionId);
        if (!section) return;
        section.dataset.route = to;
        observer.observe(section);
      });
    };

    let observer;
    observeSections();
    window.addEventListener('resize', observeSections);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observeSections);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') closeMenu();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleHomeClick(event) {
    closeMenu();
    if (pathname !== '/') return;

    event.preventDefault();
    document.getElementById('home-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <Link className="brand-lockup" to="/" aria-label={`${siteConfig.brand} home`} onClick={handleHomeClick}>
          <span className="brand-mark">PK</span>
          <span className="brand-name">
            {siteConfig.brand}<span className="brand-period">.</span>
          </span>
        </Link>

        <div id="primary-navigation" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
          {links.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link${activeLink === to ? ' active' : ''}`}
              aria-current={activeLink === to ? 'page' : undefined}
              onClick={to === '/' ? handleHomeClick : closeMenu}
            >
              {label}
            </Link>
          ))}
          <button
            type="button"
            className="theme-toggle mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Link className="button button-small nav-hire" to="/contact/" onClick={closeMenu}>
            Hire me <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle desktop-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Link className="button button-small desktop-hire" to="/contact/">
            Hire me <span aria-hidden="true">↗</span>
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

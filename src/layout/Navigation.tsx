import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../logo.svg';
import './navigation.scss';

const appLinks = [
  { label: 'Meal Tracker', path: '/meal-tracker' },
  { label: 'Members Only', path: '/members-only' },
  { label: 'Photo Sharing', path: '/photo-sharing' },
  { label: 'Stock Trading', path: '/stocks' },
];

const gameLinks = [
  { label: 'X-O', path: '/x-o' },
  { label: 'Star Match', path: '/star-match' },
];

const diverseLinks = [
  { label: 'Github Search', path: '/github-search' },
  { label: 'Github Card', path: '/github-card' },
];

export const Navigation = ({
  toggleNav,
}: {
  toggleNav: (event: React.MouseEvent) => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    setMenuOpen(false);
    setOpenGroup(null);
  }, [location.pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const goTo = (path: string) => {
    navigate(path);
    setMenuOpen(false);
    setOpenGroup(null);
  };

  const renderGroup = (
    id: string,
    label: string,
    links: { label: string; path: string }[],
  ) => (
    <div className={`app-nav-group${openGroup === id ? ' is-open' : ''}`}>
      <button
        type="button"
        className="app-nav-group-toggle"
        aria-expanded={openGroup === id}
        onClick={() => setOpenGroup(openGroup === id ? null : id)}
      >
        {label}
      </button>
      <div className="app-nav-menu">
        {links.map((link) => (
          <button
            key={link.path}
            type="button"
            onClick={() => goTo(link.path)}
          >
            {link.label}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <header className="app-header">
      <nav className="app-navbar" ref={navRef}>
        <button
          type="button"
          className="app-nav-brand"
          onClick={toggleNav}
          aria-label="Open side menu"
        >
          <img src={logo} className="App-logo" alt="logo" />
        </button>
        <div
          id="responsive-navbar-nav"
          className={`app-nav-links${menuOpen ? ' is-open' : ''}`}
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/todo" onClick={() => setMenuOpen(false)}>
            Todo
          </Link>
          {renderGroup('apps', 'Apps', appLinks)}
          {renderGroup('games', 'Games', gameLinks)}
          {renderGroup('diverse', 'Diverse', diverseLinks)}
        </div>
        <button
          type="button"
          className="app-nav-toggle"
          aria-controls="responsive-navbar-nav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="app-nav-toggle-bar" />
          <span className="app-nav-toggle-bar" />
          <span className="app-nav-toggle-bar" />
        </button>
      </nav>
    </header>
  );
};

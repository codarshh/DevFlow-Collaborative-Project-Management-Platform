import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import profileAvatar from '../assets/profile-avatar.png';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/comment', label: 'Comment' },
];

export default function Navbar({ username = '' }) {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setMenuOpen(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="nav-header">
      <nav className="nav" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">◈</span>
          <span>DevFlow</span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div id="primary-nav-menu" className={`nav-right${menuOpen ? ' is-open' : ''}`}>
          <ul className="nav-links">
            {NAV_ITEMS.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={closeMenu}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <form className="nav-search" role="search" onSubmit={handleSearchSubmit}>
            <svg
              className="nav-search-icon"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="6" />
              <path d="M13.5 13.5L17.5 17.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search"
            />
          </form>

          <NavLink
            to="/profile"
            onClick={closeMenu}
            className={({ isActive }) => `nav-profile${isActive ? ' active' : ''}`}
            aria-label="Profile"
          >
            <span className="profile-avatar" aria-hidden="true">
              <img src={profileAvatar} alt="" className="profile-avatar-img" />
            </span>
            <span>{username || 'Profile'}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

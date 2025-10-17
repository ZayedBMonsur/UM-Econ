import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Navbar provides the primary site navigation. On large screens the
 * links are displayed inline; on small screens the links collapse
 * into a mobile menu toggled by a hamburger button. Clicking a link
 * on the homepage triggers a scroll to the relevant section. For
 * other routes the navigation redirects to the home page and passes
 * scrollTarget state to the router, allowing the home component to
 * handle the scroll when it loads. Links to external pages (like
 * reports and constitution) use regular anchors.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  /**
   * Navigate to the home route with an optional target id for smooth
   * scrolling. Close the mobile menu after navigating.
   *
   * @param {string} id The id of the section to scroll to on home
   */
  const handleNavClick = (id) => {
    navigate('/', { state: { scrollTarget: id } });
    setOpen(false);
  };

  return (
    <header style={{
      backgroundColor: 'var(--color-yellow)',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      width: '100%',
      zIndex: 1000
    }}>
      <nav style={{
        maxWidth: 'var(--container-width)',
        margin: '0 auto',
        padding: '1rem 1.5rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo and site name */}
        <div
          onClick={() => handleNavClick('hero')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <img src="/logo.png" alt="UM Econ logo" style={{ height: '40px', width: 'auto' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-brown-dark)' }}>UM ECON</span>
        </div>

        {/* Desktop navigation */}
        <ul className="nav-desktop" style={{
          display: 'flex',
          gap: '1.25rem',
          listStyle: 'none',
          margin: 0,
          padding: 0
        }}>
          <li><button className="nav-btn" onClick={() => handleNavClick('about')}>About</button></li>
          <li><button className="nav-btn" onClick={() => handleNavClick('join')}>Join</button></li>
          <li><button className="nav-btn" onClick={() => handleNavClick('alumni')}>Alumni</button></li>
          <li><button className="nav-btn" onClick={() => handleNavClick('news')}>Events</button></li>
          <li><button className="nav-btn" onClick={() => handleNavClick('council')}>Council</button></li>
          <li><a className="nav-btn" href="/report">Reports</a></li>
          <li><a className="nav-btn" href="/constitution">Constitution</a></li>
        </ul>

        {/* Mobile hamburger */}
        <div className="nav-mobile">
          <button
            onClick={() => setOpen(!open)}
            style={{
              fontSize: '1.5rem',
              background: 'none',
              border: 'none',
              color: 'var(--color-brown-dark)',
              cursor: 'pointer'
            }}
            aria-label="Toggle menu"
          >
            ☰
          </button>
          {open && (
            <ul style={{
              position: 'absolute',
              top: '100%',
              right: '1rem',
              backgroundColor: 'var(--color-cream)',
              borderRadius: 'var(--border-radius)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              listStyle: 'none',
              padding: '1rem',
              marginTop: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              <li><button className="nav-btn" onClick={() => handleNavClick('about')}>About</button></li>
              <li><button className="nav-btn" onClick={() => handleNavClick('join')}>Join</button></li>
              <li><button className="nav-btn" onClick={() => handleNavClick('alumni')}>Alumni</button></li>
              <li><button className="nav-btn" onClick={() => handleNavClick('news')}>Events</button></li>
              <li><button className="nav-btn" onClick={() => handleNavClick('council')}>Council</button></li>
              <li><a className="nav-btn" href="/report">Reports</a></li>
              <li><a className="nav-btn" href="/constitution">Constitution</a></li>
            </ul>
          )}
        </div>
      </nav>

      {/* Scoped styles for responsiveness */}
      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none; }
          .nav-mobile { display: block; }
        }
        @media (min-width: 769px) {
          .nav-mobile { display: none; }
        }
      `}</style>
    </header>
  );
}
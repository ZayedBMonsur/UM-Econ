import React from 'react';

/**
 * The site footer provides simple contact and social links. It uses
 * the brown palette to anchor the bottom of every page and centers
 * its content. Update the links below with the club's real social
 * handles and email addresses as needed.
 */
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{
      backgroundColor: 'var(--color-brown)',
      color: 'white',
      padding: '2rem 1rem',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <img src="/logo.png" alt="UM Econ logo" style={{ height: '50px' }} />
      </div>
      <p style={{ margin: 0, fontWeight: 600 }}>© {year} UM Economics Society</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
        <a href="mailto:umecon@umanitoba.ca" style={{ color: 'white', fontWeight: 600 }}>Email</a>
        <a href="https://discord.gg/YOUR_INVITE" target="_blank" rel="noreferrer" style={{ color: 'white', fontWeight: 600 }}>Discord</a>
        <a href="https://t.me/YOUR_CHANNEL" target="_blank" rel="noreferrer" style={{ color: 'white', fontWeight: 600 }}>Telegram</a>
      </div>
    </footer>
  );
}

export default Footer;
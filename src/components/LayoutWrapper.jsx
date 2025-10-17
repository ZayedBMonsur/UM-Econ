import React from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

/**
 * LayoutWrapper provides a consistent structure for every page with a
 * navbar at the top, the page content in the middle and a footer
 * at the bottom. It also ensures the main content area spans the full
 * width of the viewport without horizontal overflow.
 */
function LayoutWrapper({ children }) {
  return (
    <div style={{ width: '100%', overflowX: 'hidden', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}

export default LayoutWrapper;
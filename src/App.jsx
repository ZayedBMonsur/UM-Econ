import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LayoutWrapper from './components/LayoutWrapper.jsx';
import Home from './pages/Home.jsx';
import Join from './pages/Join.jsx';
import Report from './pages/Report.jsx';
import Constitution from './pages/Constitution.jsx';
import Alumni from './pages/Alumni.jsx';
import NotFound from './pages/NotFound.jsx';

/**
 * The root application component defines the top level router and wraps
 * all pages with a layout that provides a persistent navbar and footer.
 */
function App() {
  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/join" element={<Join />} />
          <Route path="/report" element={<Report />} />
          <Route path="/constitution" element={<Constitution />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
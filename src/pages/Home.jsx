import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Home page for UM Econ Society. It contains several scrollable sections
 * including a hero with large gradient, an about section, a join/CTA
 * section, alumni preview, news & events and councillors with year
 * switchers. Smooth scroll behaviour is enabled via the router state.
 */
function Home() {
  const location = useLocation();
  // Selected year for councillors; default to 2025
  const [year, setYear] = useState('2025');

  // Scroll to a section when coming from another route with scrollTarget
  useEffect(() => {
    const scrollTarget = location.state?.scrollTarget;
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    }
  }, [location.state]);

  // Councillor data keyed by year. Emails are placeholders; update
  // with real addresses as needed.
  const councillors = {
    '2025': [
      { role: 'President', name: 'Abby Procter', email: 'proctera@myumanitoba.ca' },
      { role: 'Vice President', name: 'Christian Loney', email: 'christian.loney@myumanitoba.ca' },
      { role: 'Executive Assistant', name: 'Zayed Bin Monsur', email: 'monsurz@myumanitoba.ca' },
      { role: 'First Year Representative', name: 'Arora', email: 'aroraj@myumanitoba.ca' },
      { role: 'Director of Communications', name: 'Josef Marvin Bocaya', email: 'bocayajm@myumanitoba.ca' },
      { role: 'Black Students’ Representative', name: 'Princess Grant', email: 'tasiep@myumanitoba.ca' },
      { role: 'International Student Representative', name: 'Mimi (Chinemerem Akalonu)', email: 'akalonu@myumanitoba.ca' },
      { role: 'Junior Economist', name: 'Luke Robins', email: 'robinsl1@myumanitoba.ca' }
    ],
    '2026': [
      { role: 'President', name: 'TBD', email: '' },
      { role: 'Vice President', name: 'TBD', email: '' },
      { role: 'Executive Assistant', name: 'TBD', email: '' },
      { role: 'First Year Representative', name: 'TBD', email: '' },
      { role: 'Director of Communications', name: 'TBD', email: '' },
      { role: 'Black Students’ Representative', name: 'TBD', email: '' },
      { role: 'International Student Representative', name: 'TBD', email: '' },
      { role: 'Junior Economist', name: 'TBD', email: '' }
    ],
    '2027': [
      { role: 'President', name: 'TBD', email: '' },
      { role: 'Vice President', name: 'TBD', email: '' },
      { role: 'Executive Assistant', name: 'TBD', email: '' },
      { role: 'First Year Representative', name: 'TBD', email: '' },
      { role: 'Director of Communications', name: 'TBD', email: '' },
      { role: 'Black Students’ Representative', name: 'TBD', email: '' },
      { role: 'International Student Representative', name: 'TBD', email: '' },
      { role: 'Junior Economist', name: 'TBD', email: '' }
    ]
  };

  // Render councillor rows for the selected year
  const renderCouncillors = () => {
    return councillors[year].map((item, index) => (
      <li key={index} style={{ marginBottom: '0.5rem' }}>
        <strong>{item.name}</strong> — {item.role}
        {item.email && (
          <span>
            {' '}–{' '}
            <a href={`mailto:${item.email}`} style={{ color: 'var(--color-brown-dark)', fontWeight: 600 }}>
              {item.email}
            </a>
          </span>
        )}
      </li>
    ));
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Hero Section */}
      <section
        id="hero"
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundImage: 'linear-gradient(135deg, var(--color-yellow), var(--color-accent))',
          color: 'var(--color-brown-dark)',
          textAlign: 'center',
          padding: '4rem 1rem'
        }}
        data-aos="fade-up"
      >
        <h1 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>UM Econ is VIBING</h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '800px', marginTop: '1rem' }}>
          Where serious minds meet serious memes — and sometimes economics.
        </p>
        <a href="/join" className="cta" style={{ marginTop: '2rem' }}>
          Join the Funk →
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="section" data-aos="fade-up">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <i className="fa-solid fa-lightbulb"></i>
          What We Do
        </h2>
        <p>
          From panel discussions to meme night with the Fed, we keep econ fun, weird, and wildly relevant. We host workshops,
          publish the monthly economics report, and build a community where everyone can learn.
        </p>
      </section>

      {/* Join Section */}
      <section id="join" className="section" style={{ backgroundColor: 'var(--color-cream)' }} data-aos="fade-up">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <i className="fa-solid fa-users"></i>
          Why Join?
        </h2>
        <p style={{ maxWidth: '800px' }}>
          Whether you're a spreadsheet slayer, policy debater or just here for the free snacks, you'll find your people in UM
          Econ. Gain access to exclusive events, build your network and shape the conversation.
        </p>
        <a href="/join" className="cta" style={{ marginTop: '1.5rem' }}>
          Become a Member
        </a>
      </section>

      {/* Alumni Section */}
      <section id="alumni" className="section" data-aos="fade-up">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <i className="fa-solid fa-graduation-cap"></i>
          Alumni Network
        </h2>
        <p>
          Our alumni have gone on to graduate programs, public service and private industry. Stay tuned for stories and
          testimonials from past execs!
        </p>
      </section>

      {/* News & Events Section */}
      <section id="news" className="section" style={{ backgroundColor: 'var(--color-cream)' }} data-aos="fade-up">
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <i className="fa-solid fa-calendar-days"></i>
          News & Events
        </h2>
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '1.5rem' }}>
          <li style={{ backgroundColor: 'var(--color-accent)', padding: '1rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Networking Night – Sept 15, 2025</h4>
            <p style={{ margin: 0 }}>Come meet your fellow econ students at our first mixer of the year.</p>
          </li>
          <li style={{ backgroundColor: 'var(--color-accent)', padding: '1rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>August Report Now Live</h4>
            <p style={{ margin: 0 }}>Check out our student-written summary of local and global economic trends.</p>
          </li>
          <li style={{ backgroundColor: 'var(--color-accent)', padding: '1rem', borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow)' }}>
            <h4 style={{ margin: '0 0 0.5rem 0' }}>Panel: Women in Econ – Oct 2, 2025</h4>
            <p style={{ margin: 0 }}>Register to hear from alumni and profs about inclusive pathways in the field.</p>
          </li>
        </ul>
      </section>

      {/* Councillors Section */}
      <section id="council" className="section" data-aos="fade-up" style={{ backgroundColor: 'var(--color-cream)' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <i className="fa-solid fa-users-gear"></i>
          Councillors — <span style={{ fontWeight: 600 }}>{year}</span>
        </h2>
        {/* Year switchers */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          {['2025', '2026', '2027'].map((y) => (
            <button
              key={y}
              className="cta"
              style={{
                backgroundColor: year === y ? 'var(--color-yellow)' : 'var(--color-accent)',
                color: 'var(--color-brown-dark)',
                pointerEvents: y === '2026' || y === '2027' ? 'none' : 'auto',
                opacity: y === '2026' || y === '2027' ? 0.5 : 1
              }}
              onClick={() => setYear(y)}
              disabled={y === '2026' || y === '2027'}
            >
              {y}
            </button>
          ))}
        </div>
        <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem' }}>{renderCouncillors()}</ul>
      </section>
    </div>
  );
}

export default Home;
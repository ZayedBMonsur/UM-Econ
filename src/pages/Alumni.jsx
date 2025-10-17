import React from 'react';

/**
 * Alumni page highlights past members of the UM Econ Society. In the
 * future this could be replaced with dynamic content pulled from a
 * CMS or database. For now it displays a simple message inviting
 * alumni to share their experiences.
 */
function Alumni() {
  return (
    <section className="section" style={{ maxWidth: '800px' }} data-aos="fade-up">
      <h2>Alumni</h2>
      <p>
        Our alumni network spans grad programs, government agencies and leading companies across Canada and beyond. We’re
        gathering stories, advice and testimonials from those who’ve been part of UM Econ. Check back soon to meet the
        students who walked before you.
      </p>
      <p>
        Are you an alumnus of UM Econ? Share your story with us at{' '}
        <a href="mailto:umecon@umanitoba.ca" style={{ color: 'var(--color-brown-dark)', fontWeight: 600 }}>umecon@umanitoba.ca</a>.
      </p>
    </section>
  );
}

export default Alumni;
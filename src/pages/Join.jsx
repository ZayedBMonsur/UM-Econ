import React from 'react';

/**
 * Join page for UM Econ. Provides a simple membership form for
 * students to register their interest in the society. This page
 * complements the join section on the home page by offering a more
 * detailed call to action. Currently the form does not submit to any
 * backend; integrate with Firebase or another service as needed.
 */
function Join() {
  return (
    <section className="section" style={{ maxWidth: '600px' }} data-aos="fade-up">
      <h2>Become a Member</h2>
      <p>
        Ready to join UM Econ? Fill out your details below and we’ll get in touch with information about
        membership, upcoming events and volunteer opportunities.
      </p>
      <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Full Name</span>
          <input type="text" required style={{ padding: '0.5rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-brown)' }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Email</span>
          <input type="email" required style={{ padding: '0.5rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-brown)' }} />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Year of Study</span>
          <select style={{ padding: '0.5rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-brown)' }}>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year+</option>
            <option>Graduate</option>
          </select>
        </label>
        <label style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Tell us about your interests</span>
          <textarea rows="4" style={{ padding: '0.5rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--color-brown)' }}></textarea>
        </label>
        <button type="submit" className="cta" style={{ alignSelf: 'flex-start' }}>
          Submit
        </button>
      </form>
    </section>
  );
}

export default Join;
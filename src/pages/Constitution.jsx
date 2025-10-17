import React from 'react';

/**
 * Constitution page describes the governance framework of the society.
 * This content is illustrative; update the articles and sections to
 * reflect your real constitution. The layout uses headings and
 * paragraphs for readability and invites visitors to contact the
 * exec team with questions.
 */
function Constitution() {
  return (
    <section className="section" style={{ maxWidth: '800px' }} data-aos="fade-up">
      <h2>UM Econ Constitution</h2>
      <h3>Article I — Name</h3>
      <p>The name of the organization shall be the University of Manitoba Economics Society (UM Econ).</p>
      <h3>Article II — Purpose</h3>
      <p>The purpose of the society is to foster interest and engagement in economics through academic, professional and social events.</p>
      <h3>Article III — Membership</h3>
      <p>Membership shall be open to all students at the University of Manitoba interested in economics, regardless of program or faculty.</p>
      <h3>Article IV — Executive Roles</h3>
      <p>The society shall be governed by an executive board consisting of a President, Vice President, Director of Communications, Director of Finance, Director of Events and any other roles deemed necessary.</p>
      <h3>Article V — Councillors and Groups</h3>
      <p>
        Councillors support the executive team in executing initiatives and leading student engagement. Councillors may serve on
        groups such as Events, Communications, Research, Design or other committees established each year. New groups may be
        created annually at the discretion of the executive.
      </p>
      <h3>Article VI — Amendments</h3>
      <p>
        Amendments to this constitution require a two‑thirds majority vote of the executive board and must be ratified at a
        general meeting of members.
      </p>
      <p>Questions about governance? Contact the executive team at <a href="mailto:umecon@umanitoba.ca">umecon@umanitoba.ca</a>.</p>
    </section>
  );
}

export default Constitution;
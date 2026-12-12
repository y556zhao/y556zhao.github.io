import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Main from '../layouts/Main';
import contacts from '../data/contact';

export const Profiles = () => (
  <div className="profiles">
    {contacts.map(({ label, link, icon }) => (
      <a href={link} key={label} aria-label={label}>
        <FontAwesomeIcon icon={icon} />
        {label !== 'X' && label}
      </a>
    ))}
  </div>
);

const Contact = () => (
  <Main title="Contact" description="Get in touch with Yuchi (Allan) Zhao.">
    <section className="contact">
      <h1>Contact</h1>
      <p>For research questions and collaborations, email me at <a href="mailto:allan.zhao@utoronto.ca">allan.zhao@utoronto.ca</a>.</p>
      <Profiles />
      <h2>Outside the lab</h2>
      <p>
        I enjoy photography, stamp carving, playing clarinet, badminton, cooking, and baking.
        I’m also interested in positive psychology.
      </p>
    </section>
  </Main>
);

export default Contact;

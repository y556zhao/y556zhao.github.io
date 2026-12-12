import React from 'react';

import Main from '../layouts/Main';

import { scholarUrl } from '../data/contact';
import papers from '../data/papers';

const authorName = 'Yuchi Zhao';

const authorRole = ({ authors, coFirstCount, equalContribution }) => {
  if (coFirstCount && authors.slice(0, coFirstCount).includes(authorName)) return 'Equal contribution';
  if (authors[0] === authorName) return 'First author';
  if (equalContribution) return 'Equal contribution';
  return null;
};

const Publications = () => (
  <Main title="Publications" description="Publications and preprints by Yuchi (Allan) Zhao.">
    <div className="section-head publications-head">
      <h1 id="papers">Publications</h1>
      <a href={scholarUrl}>Google Scholar ↗</a>
    </div>
    {papers.map(({ year, entries }) => (
      <section className="paper-year" key={year}>
        <h2>{year}</h2>
        <ul>
          {entries.map((paper) => {
            const {
              title, authors, venue, link, project, coFirstCount,
            } = paper;
            const role = authorRole(paper);
            return (
              <li key={link}>
                <a href={link}>{title}</a>
                <div className="authors">
                  {authors.map((name, index) => (
                    <React.Fragment key={name}>
                      {index > 0 && ', '}
                      {name === authorName ? <strong>{name}</strong> : name}
                      {index < coFirstCount && <sup aria-label="Equal contribution">*</sup>}
                    </React.Fragment>
                  ))}
                </div>
                <small>
                  {role && <span className="author-role">{role}</span>}
                  {venue}
                  {paper.cover && <> · <a href={paper.cover}>Journal cover ↗</a></>}
                  {project && <> · <a href={project}>Project website</a></>}
                </small>
              </li>
            );
          })}
        </ul>
      </section>
    ))}
  </Main>
);

export default Publications;

import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

import Cell from '../components/Projects/Cell';
import { scholarUrl } from '../data/contact';
import papers from '../data/papers';
import data from '../data/projects';

const authorName = 'Yuchi Zhao';

const authorRole = ({ authors, coFirstCount, equalContribution }) => {
  if (coFirstCount && authors.slice(0, coFirstCount).includes(authorName)) return 'Equal contribution';
  if (authors[0] === authorName) return 'First author';
  if (equalContribution) return 'Equal contribution';
  return null;
};

const Projects = () => (
  <Main title="Projects" description="Robotics projects and research papers by Yuchi (Allan) Zhao.">
    <article className="post" id="projects">
      <header>
        <div className="title">
          <h2>
            <Link to="/projects">Projects &amp; Papers</Link>
          </h2>
          <p>
            <a href="#papers">Jump to papers</a>
            {' · '}
            <a href={scholarUrl}>Google Scholar</a>
          </p>
        </div>
      </header>
      <h2 id="featured-projects">Featured projects</h2>
      {data.map((project) => (
        <Cell data={project} key={project.title} />
      ))}
      <h2 id="papers">Papers</h2>
      {papers.map(({ year, entries }) => (
        <section className="paper-year" key={year}>
          <h3>{year}</h3>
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
                    {project && <> · <a href={project}>Project website</a></>}
                  </small>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </article>
  </Main>
);

export default Projects;

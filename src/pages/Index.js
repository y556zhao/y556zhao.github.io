import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Main from '../layouts/Main';
import { Profiles } from './Contact';
import Cell from '../components/Projects/Cell';
import papers from '../data/papers';
import projects, { projectLinks } from '../data/projects';

const publications = papers.flatMap(({ entries, year }) => (
  entries.map((paper) => ({ ...paper, year }))
));

const Research = () => (
  <div id="projects">
    <div className="section-head">
      <h2 id="featured-projects">Selected research</h2>
      <Link to="/projects">All publications →</Link>
    </div>
    {projects.map((project) => (
      <Cell
        data={project}
        key={project.title}
        paper={publications.find((paper) => paper.project === project.link)}
      />
    ))}
  </div>
);

const organa = publications.find((paper) => paper.project === projectLinks.organa);
const sbl = projects.find((project) => project.link === projectLinks.sbl);
const anyplace = projects.find((project) => project.link === projectLinks.anyplace);
const news = [
  ['Nov 2026', <><em>Nature</em> covered our work on Self-Building Labs.</>, sbl.coverage[0].link],
  ['Oct 2026', 'We introduced Self-Building Labs for robotic experimentation.', projectLinks.sbl],
  ['Jun 2026', 'We released DEHP for chunk-based robot policies.', projectLinks.dehp],
  [
    'May 2026',
    'I joined the NVIDIA Seattle Robotics Lab as a Research Scientist Intern.',
    'https://research.nvidia.com/labs/srl/',
  ],
  ['Mar 2026', 'I presented AnyPlace at the Canadian Physical AI Institute.', anyplace.talks[0].link],
  ['Aug 2025', 'I gave a talk on AnyPlace at Accelerate 2025 in Toronto.', anyplace.talks[1].link],
  ['Feb 2025', <>ORGANA was featured on the cover of <em>Matter</em>.</>, organa.cover],
  ['2023', 'We published MVTrans at ICRA.', projectLinks.mvtrans],
];

const News = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="news">
      <div className="section-head">
        <h2>Recent news</h2>
        <button type="button" aria-expanded={expanded} aria-controls="updates" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show less ↑' : 'All news ↓'}
        </button>
      </div>
      <ul id="updates">
        {news.slice(0, expanded ? news.length : 5).map(([date, text, link]) => (
          <li key={date}>
            <a href={link}><time>{date}</time><span>{text}</span><span aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Home = () => (
  <Main title="Home" description="Yuchi (Allan) Zhao studies robot learning and manipulation for laboratory automation at the University of Toronto and NVIDIA.">
    <section className="intro">
      <h1>Yuchi (Allan) Zhao</h1>
      <p className="tagline">Robot learning and manipulation for laboratory automation</p>
      <img className="portrait" src="/images/allan.jpg" alt="Yuchi (Allan) Zhao" />
      <div className="bio">
        <p>
          I’m a computer science PhD student at the University of Toronto’s <a href="https://www.matter.toronto.edu/">Matter Lab</a> and the <a href="https://vectorinstitute.ai/">Vector Institute</a>, supervised by <a href="https://www.matter.toronto.edu/basic-content-page/about-alan">Alán Aspuru-Guzik</a> and <a href="https://www.cs.toronto.edu/~florian/">Florian Shkurti</a>. I’m also a Research Scientist Intern at the <a href="https://research.nvidia.com/labs/srl/">NVIDIA Seattle Robotics Lab</a>, where I work on robot manipulation for laboratory automation.
        </p>
        <p>
          I study how robots use vision, language, and touch to handle unfamiliar objects.
          My goal is to build self-driving labs that can learn new experiments and accelerate
          materials discovery.
        </p>
        <Profiles />
      </div>
    </section>
    <News />
    <Research />
  </Main>
);

export default Home;

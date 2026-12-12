import React from 'react';
import Main from '../layouts/Main';
import Education from '../components/Resume/Education';
import Experience from '../components/Resume/Experience';
import degrees from '../data/resume/degrees';
import work from '../data/resume/work';

const Resume = () => (
  <Main title="Experience" description="Yuchi (Allan) Zhao’s research experience, education and teaching.">
    <div id="resume">
      <h1>Experience</h1>
      <Experience data={work} />
      <Education data={degrees} />
      <h3>Teaching</h3>
      <p>Teaching assistant at the University of Toronto</p>
      <ul>
        <li>CSC491/2600 · Capstone Design Course</li>
        <li>CSC413/2516 · Neural Networks and Deep Learning</li>
      </ul>
      <h3>Scholarships and awards</h3>
      <ul>
        <li>2023 · ICRA Travel Grant</li>
        <li>2023 · University of Waterloo Sandford Fleming Travel Awards</li>
        <li>2022 · University of Waterloo Engineer of the Future Fund</li>
        <li>2019 · University of Waterloo President Scholarship of Distinction</li>
        <li>2018 · Canada Governor General Award</li>
      </ul>
    </div>
  </Main>
);

export default Resume;

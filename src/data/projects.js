export const projectLinks = {
  sbl: 'https://self-building-labs.github.io/',
  dehp: 'https://dehp-chunking.github.io/',
  anyplace: 'https://any-place.github.io/',
  organa: 'https://ac-rad.github.io/organa/',
  mvtrans: 'https://ac-rad.github.io/MVTrans/',
};

const data = [
  {
    title: 'Self-Building Labs (SBL)',
    link: projectLinks.sbl,
    video: 'https://self-building-labs.github.io/self-building-labs-episode-1.mp4',
    image: '/images/projects/sbl.png',
    imageAlt: 'Simulation of a mobile robot connecting two laboratory workstations with robotic arms.',
    date: '2026-10',
    desc: 'Self-Building Labs develops the robot skills needed for a new experiment. AI agents test each step in a digital twin of the lab before transferring it to physical robots.',
    coverage: [
      { label: 'Nature', link: 'https://www.nature.com/articles/d41586-026-03587-x' },
      { label: 'MIT Technology Review China', link: 'https://www.mittrchina.com/news/detail/17209' },
    ],
  },
  {
    title: 'Dynamic Execution Horizon Prediction (DEHP) for Chunk-based Robot Policies',
    link: projectLinks.dehp,
    demo: '/images/projects/dehp.mp4',
    video: 'https://dehp-chunking.github.io/static/videos/dehp-video-v1.mp4',
    image: '/images/projects/dehp.png',
    date: '2026-06',
    desc: 'DEHP learns how many planned actions a robot should execute before it checks its surroundings and replans. The underlying robot policy stays fixed.',
  },
  {
    title: 'AnyPlace: Learning Generalizable Object Placement for Robot Manipulation',
    link: projectLinks.anyplace,
    demo: '/images/projects/anyplace.mp4',
    code: 'https://github.com/ac-rad/anyplace',
    video: 'https://any-place.github.io/static/videos/anyplace-release-final.mp4',
    talks: [
      { label: 'Canadian Physical AI Institute', date: '2026-03-03', link: 'https://luma.com/tp20xcls' },
      { label: 'Accelerate 2025', date: '2025-08-12', link: 'https://2025.accelerateconf.ca/program-2' },
    ],
    image: '/images/projects/anyplace.png',
    date: '2025-02-05',
    desc:
      'AnyPlace learns from synthetic data to predict where a robot can insert, stack, or hang objects in real-world environments.',
  },
  {
    title: 'ORGANA: A Robotic Assistant for Automated Chemistry Experimentation and Characterization',
    link: projectLinks.organa,
    video: 'https://www.youtube.com/watch?v=N6qMMwJ8hKQ',
    image: '/images/projects/organa.png',
    date: '2024-05',
    desc:
      'Chemists can give ORGANA instructions in natural language. The robot uses a language model to plan and carry out experiments.',
  },
  {
    title: 'MVTrans: Multi-View Perception of Transparent Objects',
    link: projectLinks.mvtrans,
    code: 'https://github.com/ac-rad/MVTrans',
    video: 'https://www.youtube.com/watch?v=8Qdc_xWVp-k',
    image: '/images/projects/mvtrans.jpg',
    date: '2023-02',
    desc:
      'MVTrans combines multiple camera views to segment transparent objects and estimate their depth and pose. We also created Syn-TODD, a synthetic dataset for training and evaluating these models.',
  },
  {
    title: 'RoboFeeder: An Autonomous Robotic System for In-mouth Feeding with Closed-loop Control',
    link: 'https://www.kinovarobotics.com/resource/robofeeder-an-autonomous-robotic-system-for-in-mouth-feeding-with-closed-loop-control',
    coverage: [{ label: 'Kinova Robotics', link: 'https://www.kinovarobotics.com/resource/robofeeder-an-autonomous-robotic-system-for-in-mouth-feeding-with-closed-loop-control' }],
    image: '/images/projects/robofeeder.png',
    date: '2023-05',
    desc:
      'RoboFeeder is a vision-based robot feeding system using a Gelsight tactile sensor and a Kinova Gen3 arm that can skewer food and feed people with disabilities.',
  },
];

export default data;

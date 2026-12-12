import { projectLinks } from './projects';

const papers = [
  {
    year: 2026,
    entries: [
      {
        title: 'Self-Building Labs',
        authors: [
          'Jiaru Bai', 'Yuchi Zhao', 'Yang Cao', 'Han Hao', 'Elia Savino',
          'Miroslav Bogdanovic', 'Geyuan Xie', 'Xiaoman Guo', 'Derk H.W. ten Klooster',
          'Simone Pilon', 'Timothy Noël', 'Varinia Bernales', 'Alán Aspuru-Guzik',
        ],
        coFirstCount: 3,
        project: projectLinks.sbl,
        venue: 'arXiv preprint',
        link: 'https://arxiv.org/abs/2610.23826',
      },
      {
        title: 'DIA: Denoising Intermediate Advantage for Diffusion Policy Optimization',
        authors: [
          'Arjun Sohal', 'Yuchi Zhao', 'Miroslav Bogdanovic', 'Alán Aspuru-Guzik',
        ],
        venue: 'arXiv preprint',
        link: 'https://arxiv.org/abs/2609.12245',
      },
      {
        title: 'Dynamic Execution Horizon Prediction for Chunk-based Robot Policies',
        authors: [
          'Yuchi Zhao', 'Miroslav Bogdanovic', 'Arjun Sohal', 'Liyu Tao', 'Kourosh Darvish',
          'Alán Aspuru-Guzik', 'Florian Shkurti', 'Animesh Garg',
        ],
        coFirstCount: 2,
        project: projectLinks.dehp,
        venue: 'arXiv preprint',
        link: 'https://arxiv.org/abs/2606.11408',
      },
      {
        title: 'El Agente Seguro: An Agent for Chemical Safety',
        authors: [
          'Yeonghun Kang', 'Shi Xuan Leong', 'Hyun Suk Park', 'Jiaru Bai', 'Sven Papidocha',
          'Yuchi Zhao', 'Rui Zhang', 'Magali Gimeno', 'Stanley Lo', 'Eric S. Isbrandt',
          'Han Hao', 'Yang Cao', 'Felix Katzenburg', 'Fangshi Du', 'Alán Aspuru-Guzik',
          'Varinia Bernales',
        ],
        venue: 'ChemRxiv preprint',
        link: 'https://doi.org/10.26434/chemrxiv.15004378/v2',
      },
      {
        title: 'MATTERIX: Toward a Digital Twin for Robotics-Assisted Chemistry Laboratory Automation',
        authors: [
          'Kourosh Darvish', 'Arjun Sohal', 'Abhijoy Mandal', 'Hatem Fakhruldeen',
          'Nikola Radulov', 'Zhengxue Zhou', 'Satheeshkumar Veeramani', 'Joshua Choi',
          'Sijie Han', 'Brayden Zhang', 'Jeeyeoun Chae', 'Alex Wright', 'Yijie Wang',
          'Hossein Darvish', 'Yuchi Zhao', 'Gary Tom', 'Han Hao', 'Miroslav Bogdanovic',
          'Gabriella Pizzuto', 'Andrew I. Cooper', 'Alán Aspuru-Guzik', 'Florian Shkurti',
          'Animesh Garg',
        ],
        venue: 'Nature Computational Science',
        link: 'https://doi.org/10.1038/s43588-025-00924-4',
      },
    ],
  },
  {
    year: 2025,
    entries: [
      {
        title: 'AnyPlace: Learning Generalizable Object Placement for Robot Manipulation',
        authors: [
          'Yuchi Zhao', 'Miroslav Bogdanovic', 'Chengyuan Luo', 'Steven Tohme',
          'Kourosh Darvish', 'Alán Aspuru-Guzik', 'Florian Shkurti', 'Animesh Garg',
        ],
        project: projectLinks.anyplace,
        venue: 'Conference on Robot Learning (CoRL)',
        link: 'https://proceedings.mlr.press/v305/zhao25b.html',
      },
      {
        title: 'Steering Towards Safe Self-Driving Laboratories',
        authors: [
          'Shi Xuan Leong', 'Caleb E. Griesbach', 'Rui Zhang', 'Kourosh Darvish',
          'Yuchi Zhao', 'Abhijoy Mandal', 'Yunheng Zou', 'Han Hao', 'Varinia Bernales',
          'Alán Aspuru-Guzik',
        ],
        equalContribution: true,
        venue: 'Nature Reviews Chemistry',
        link: 'https://doi.org/10.1038/s41570-025-00747-x',
      },
      {
        title: 'ORGANA: A Robotic Assistant for Automated Chemistry Experimentation and Characterization',
        authors: [
          'Kourosh Darvish', 'Marta Skreta', 'Yuchi Zhao', 'Naruki Yoshikawa', 'Sagnik Som',
          'Miroslav Bogdanovic', 'Yang Cao', 'Han Hao', 'Haoping Xu', 'Alán Aspuru-Guzik',
          'Animesh Garg', 'Florian Shkurti',
        ],
        coFirstCount: 3,
        project: projectLinks.organa,
        venue: 'Matter',
        cover: 'https://www.linkedin.com/posts/mattercellpress_feb-05-2025-activity-7293254295225794560-9cwE',
        link: 'https://doi.org/10.1016/j.matt.2024.10.015',
      },
    ],
  },
  {
    year: 2023,
    entries: [
      {
        title: 'Large Language Models for Chemistry Robotics',
        authors: [
          'Naruki Yoshikawa', 'Marta Skreta', 'Kourosh Darvish', 'Sebastian Arellano-Rubach',
          'Zhi Ji', 'Lasse Bjørn Kristensen', 'Andrew Zou Li', 'Yuchi Zhao', 'Haoping Xu',
          'Artur Kuramshin', 'Alán Aspuru-Guzik', 'Florian Shkurti', 'Animesh Garg',
        ],
        venue: 'Autonomous Robots',
        link: 'https://doi.org/10.1007/s10514-023-10136-2',
      },
      {
        title: 'MVTrans: Multi-View Perception of Transparent Objects',
        authors: [
          'Yi Ru Wang', 'Yuchi Zhao', 'Haoping Xu', 'Sagi Eppel', 'Alán Aspuru-Guzik',
          'Florian Shkurti', 'Animesh Garg',
        ],
        coFirstCount: 3,
        project: projectLinks.mvtrans,
        venue: 'IEEE International Conference on Robotics and Automation (ICRA)',
        link: 'https://doi.org/10.1109/ICRA48891.2023.10161089',
      },
    ],
  },
  {
    year: 2022,
    entries: [
      {
        title: 'Chemistry Lab Automation via Constrained Task and Motion Planning',
        authors: [
          'Naruki Yoshikawa', 'Andrew Zou Li', 'Kourosh Darvish', 'Yuchi Zhao', 'Haoping Xu',
          'Artur Kuramshin', 'Alán Aspuru-Guzik', 'Animesh Garg', 'Florian Shkurti',
        ],
        coFirstCount: 5,
        venue: 'arXiv preprint',
        link: 'https://arxiv.org/abs/2212.09672',
      },
      {
        title: 'Fuse Local and Global Semantics in Representation Learning',
        authors: [
          'Yuchi Zhao', 'Yuhao Zhou',
        ],
        coFirstCount: 2,
        venue: 'arXiv preprint',
        link: 'https://arxiv.org/abs/2202.13837',
      },
    ],
  },
];

export default papers;

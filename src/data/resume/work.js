/**
 * @typedef {Object} Position
 * Conforms to https://jsonresume.org/schema/
 *
 * @property {string} name - Name of the company
 * @property {string} position - Position title
 * @property {string} url - Company website
 * @property {string|undefined} startDate - Start date of the position in YYYY-MM-DD format
 * @property {string|undefined} endDate - End date of the position in YYYY-MM-DD format.
 * A start date without an end date indicates an active position.
 * @property {string|undefined} summary - html/markdown summary of the position
 * @property {string[]} highlights - plain text highlights of the position (bulleted list)
 */
const work = [
  {
    name: 'NVIDIA Seattle Robotics Lab',
    position: 'Research Scientist Intern',
    startDate: '2026-05',
    url: 'https://research.nvidia.com/labs/srl/',
    highlights: [
      'Work with Caelan Reed Garrett, Jie Xu, Wei Yang, and Yash Narang on robot manipulation for laboratory automation.',
    ],
  },
  {
    name: 'University of Toronto',
    position: 'Research Associate',
    url: 'https://web.cs.toronto.edu/',
    startDate: '2021-07-01',
    endDate: '2024-08-01',
    highlights: [
      'Studied robot vision and manipulation for self-driving labs with Alán Aspuru-Guzik, Florian Shkurti, and Animesh Garg.',
      'Integrated language planning, perception, and robot control to automate electrochemical experiments.',
      'Developed a multi-view pose estimation method for manipulating transparent laboratory vessels.',
    ],
  },
  {
    name: 'Ford Motor Company',
    position: 'Firmware Developer',
    url: 'https://www.ford.ca/',
    startDate: '2021-05-01',
    endDate: '2021-08-31',
    highlights: [
      'Developed C firmware for the bootloader and board support package on Qualcomm 5G chips in vehicle telematics units.',
      'Designed a token verification system for the bootloader to prevent unauthorized firmware updates.',
      'Supported image flashing and partition updates for over-the-air firmware delivery.',
    ],
  },
  {
    name: 'Miovision Technologies Inc.',
    position: 'Computer Vision Engineer',
    url: 'https://miovision.com/',
    startDate: '2020-01-01',
    endDate: '2020-04-30',
    highlights: [
      'Built a fisheye image dataset for semantic segmentation and developed an annotation pipeline in Python using AWS.',
      'Compared segmentation architectures for traffic intersection analysis.',
      'Trained a DeepLabV3+ model in TensorFlow to interpret traffic scenes from fisheye cameras.',
    ],
  },
  {
    name: 'Eagle Vision Systems',
    position: 'Deep Learning Engineer',
    url: 'https://mcneilusgarbagetrucks.com/news/mcneilus-acquires-cartseeker-vehicle-automation-technology',
    startDate: '2019-07-01',
    endDate: '2020-01-31',
    highlights: [
      'Built a Keras and OpenCV classifier that identified garbage bin colors with 98.8% accuracy.',
      'Converted training data to TFRecord and improved processing speed by 30% using TensorRT.',
    ],
  },
  {
    name: 'HiRide Share Ltd',
    position: 'Full Stack App Developer',
    url: 'https://hiride.ca/',
    startDate: '2019-07-01',
    endDate: '2020-01-31',
    highlights: [
      'Led two co-op students in building in-app messaging with React Native, Redux, and Socket.io.',
      'Built a navigation screen with live location updates in React Native.',
      'Developed a REST API for messaging and navigation with Node.js, Express, and Mongoose.',
    ],
  },
];

export default work;

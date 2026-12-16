// Member cards on the About page, in display order (left to right, top to bottom).
// Empty fields show a faint "content here" placeholder until they're filled in.
// Photos: drop a square image in src/assets/team/, import it, and set `photo`.
// Bios come from the team's "About Me Draft" Google Doc.

import type { Member } from './types'

import melvinPhoto from '../assets/team/melvin.jpg'
import gavinPhoto from '../assets/team/gavin.jpg'
import jaiPhoto from '../assets/team/jai.jpg'
import francescaPhoto from '../assets/team/francesca.jpg'
import nicolePhoto from '../assets/team/nicole.png'
import kevinPhoto from '../assets/team/kevin.jpg'

export const team: Member[] = [
  {
    name: 'Melvin Tam',
    major: 'Statistics and Data Science',
    role: 'Project Manager',
    details:
      "Hi! My name is Melvin, a third year Statistics and Data Science major. As the project manager, I ensured that communication among team members was efficient and kept track of all project documentation. I also contributed to the website's development by providing design suggestions to improve its visual appeal and working with the team to embed data visualizations.",
    contact: [
      { href: 'https://www.linkedin.com/in/melvin-tam0/' },
      { href: 'https://github.com/Melvin-Tam', label: 'GitHub' },
    ],
    photo: melvinPhoto,
  },
  {
    name: 'Gavin Torrecampo',
    major: 'Computer Science',
    role: 'Web Designer',
    details: 'Hey, I\'m Gavin! I\'m a fourth year in Computer Science. I have a lot of experience designing and building websites, and recently also in video game development. As the team\'s Web Designer, I oversaw the design and structure of the site, drafting wireframes in Figma, and then deploying our full site with GitHub pages.',
    contact: [
      { href: 'https://www.linkedin.com/in/gavin-torrecampo-a93164267/' },
      { href: 'https://github.com/Vir1dian', label: 'GitHub' },
      { href: 'https://vir1dian.github.io/portfolio/', label: 'Portfolio' },
    ],
    photo: gavinPhoto,
  },
  {
    name: 'Nicole Pang',
    major: 'Sociology',
    role: 'Editor',
    details: 'Hi friends! My name is Nicole, I am a 3rd Sociology major, hoping to minor in Digital Humanities. As the Editor, I was responsible for reviewing and revising our project\'s written content and data to ensure clarity, accuracy, and consistency. I corrected grammatical, spelling, and punctuation errors, improved sentence structure, and added important information when necessary. I also ensured that our arguments aligned with our research questions and data visualizations. Additionally, I helped maintain a consistent academic tone and reviewed the overall organization of the project to make it more cohesive, professional, and appealing to the audience.',
    contact: [],
    photo: nicolePhoto,
  },
  {
    name: 'Kevin Blake',
    major: 'Statistics and Data Science',
    role: 'Data Specialist',
    details:
      'I was responsible for cleaning and preparing our data set for analysis. I also assisted in the creation and polishing of our data visualizations.',
    contact: [{ href: 'https://www.linkedin.com/in/kevinnblake' }],
    photo: kevinPhoto,
  },
  {
    name: 'Jai Binning',
    major: 'Cognitive Science',
    role: 'Data Visualization Specialist',
    details:
      'Hello, I\'m Jai, a fourth year Cognitive Science major with strong interest in UX/UI. As the Data Visualization Specialist, I oversaw the project\'s data visualizations. I ensured that the data was in the right format. Also fine tuned data visualizations and added them to the site.',
    contact: [{ href: 'https://www.linkedin.com/in/jaibinning' }],
    photo: jaiPhoto,
  },
  {
    name: 'Francesca He',
    major: 'Economics',
    role: 'Content Developer',
    details:
      "Hi! My name is Francesca, and my major is Econ. I am interested in business, data analysis, and how economic and social factors affect people's lives. As a content developer for TravelCrew, I am responsible for organizing research results and creating clear and engaging content for the website. Through this project, I hope to explore immigration trends from different perspectives, make complex data more understandable, and make it more meaningful for our audience.",
    photo: francescaPhoto,
  },
]

import afth from './assets/images/afth.png';
import nest from './assets/images/nest.jpeg';
import techmaghi from './assets/images/techmaghi.png';
import grabngo from './assets/images/grabngo.png';
import movierecom from './assets/images/movierecom.png';
import cookmate from './assets/images/cookmate.png';

export const profile = {
  name: 'Afthab Rahman',
  photo: afth,
  role: 'Frontend & Full-Stack Developer',
  location: 'Perumbavoor, Kerala',
  locationLink: 'https://maps.app.goo.gl/XXy17FUCckNUt5Qw8',
  email: 'afthabr88@gmail.com',
  phone: '+91 77361 74875',
  phoneDisplay: '+91 77361 74875',
  linkedin: 'https://www.linkedin.com/in/afthaab-rahman',
  github: 'https://github.com/4fthaab',
};

export const roles = [
  'Frontend Developer',
  'Full-Stack Engineer',
  'UI Craftsman',
  'Problem Solver',
];

export const about = {
  paragraphs: [
    "I'm a Computer Science Engineering graduate who spent the last six months building production frontend and shipping across multiple projects during a hands-on internship at NeST Digital.",
    "I care about the details that make software feel right — clean component architecture, fast interfaces, and UI that doesn't get in the user's way. Angular, React, and REST APIs are where I spend most of my time, alongside a growing interest in applying data science to real products.",
    "I'm currently looking for a full-time role where I can keep building things people actually use — open to frontend, full-stack, or product engineering opportunities.",
  ],
};

export const skills = [
  { name: 'JavaScript', icon: 'Braces' },
  { name: 'TypeScript', icon: 'FileCode' },
  { name: 'React', icon: 'Atom' },
  { name: 'Angular', icon: 'Component' },
  { name: 'HTML', icon: 'Code2' },
  { name: 'CSS', icon: 'Palette' },
  { name: 'Tailwind CSS', icon: 'Wind' },
  { name: 'Python', icon: 'Terminal' },
  { name: 'Java', icon: 'Coffee' },
  { name: 'Flask', icon: 'FlaskConical' },
  { name: 'REST APIs', icon: 'Plug' },
  { name: 'MySQL', icon: 'Database' },
  { name: 'Firebase', icon: 'Flame' },
  { name: 'Git', icon: 'GitBranch' },
  { name: 'NumPy', icon: 'Calculator' },
  { name: 'Pandas', icon: 'Table' },
    { name: 'REST APIs', icon: 'Plug' },

];

export const experience = [
  {
    role: 'Frontend Developer Intern',
    company: 'NeST Digital',
    companyUrl: 'https://www.nestdigital.com',
    logo: nest,
    duration: 'Mar 2025 – Apr 2025',
    description:
      'Contributed to the development of responsive and dynamic web applications, including eKart and CookMate, using Angular. Designed and implemented modular UI components, optimized routing and navigation, and integrated REST APIs to fetch and display live data.',
  },
  {
    role: 'Data Science Intern',
    company: 'Techmaghi LLP',
    companyUrl: 'https://www.techmaghi.com',
    logo: techmaghi,
    duration: 'Oct 2024',
    description:
      'Developed a movie recommendation system in Python leveraging genre-based filtering and review-based ranking to provide personalized suggestions.',
  },
];

export const projects = [
  {
    title: 'Grab N Go: Supermarket Assistant',
    image: grabngo,
    description:
      'Led a team to develop a full-stack web application using Python Flask and Firebase, featuring item search with interactive mini-map highlights.',
    link: 'https://grab-and-go-0gmo.onrender.com/',
    tags: ['Flask', 'Firebase', 'Python'],
  },
  {
    title: 'Movie Recommendation System',
    image: movierecom,
    description:
      'Built a recommendation engine that suggests movies from a dataset of 10,330 titles and 105,340 ratings based on popularity or user-selected genres.',
    link: 'https://github.com/4fthaab/movierecommendationsystem',
    tags: ['Python', 'Pandas', 'Data Science'],
  },
  {
    title: 'CookMate',
    image: cookmate,
    description:
      'A dynamic recipe web application using Angular, leveraging reusable components to efficiently display multiple food recipes with REST API integration.',
    link: 'https://github.com/4fthaab/cookmate',
    tags: ['Angular', 'REST API', 'TypeScript'],
  },
  {
    title: 'Grab N Go: Supermarket Assistant',
    image: grabngo,
    description:
      'Led a team to develop a full-stack web application using Python Flask and Firebase, featuring item search with interactive mini-map highlights.',
    link: 'https://grab-and-go-0gmo.onrender.com/',
    tags: ['Flask', 'Firebase', 'Python'],
  },
  {
    title: 'CookMate',
    image: cookmate,
    description:
      'A dynamic recipe web application using Angular, leveraging reusable components to efficiently display multiple food recipes with REST API integration.',
    link: 'https://github.com/4fthaab/cookmate',
    tags: ['Angular', 'REST API', 'TypeScript'],
  },{
    title: 'CookMate',
    image: cookmate,
    description:
      'A dynamic recipe web application using Angular, leveraging reusable components to efficiently display multiple food recipes with REST API integration.',
    link: 'https://github.com/4fthaab/cookmate',
    tags: ['Angular', 'REST API', 'TypeScript'],
  },
];

export const leadership = [
  {
    role: 'Technical Co-Lead',
    org: 'Innovation and Entrepreneurship Development Club — IEDC',
    duration: 'Jul 2025 – Present',
    icon: 'Laptop2',
  },
  {
    role: 'Student Coordinator',
    org: 'Technovalley Technology Club',
    duration: 'Jan 2025 – Present',
    icon: 'UsersRound',
  },
  {
    role: 'Executive Member',
    org: 'Youth Red Cross, Unit No. 32',
    duration: '2023 – Present',
    icon: 'HeartHandshake',
  },
  {
    role: 'Newsletter Editor',
    org: 'Department of CSE',
    duration: '2023 – 2025',
    icon: 'Newspaper',
  },
  {
    role: 'College Union Member — Class Representative',
    org: 'Ilahia College of Engineering and Technology',
    duration: '2023 – 2024',
    icon: 'UserRound',
  },
];

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

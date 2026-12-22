import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './db.js';
import Admin from '../models/Admin.js';
import PortfolioProfile from '../models/PortfolioProfile.js';
import Project from '../models/Project.js';

dotenv.config();

const initialProfile = {
  key: 'main',
  personalInfo: {
    name: 'Aamata Dimpul Saaly',
    firstName: 'Aamata Dimpul',
    lastName: 'Saaly',
    initials: 'DS',
    title: 'Full Stack Developer | Web Developer | UI/UX Enthusiast',
    roleParts: ['Full Stack Developer', 'Web Developer', 'UI/UX Enthusiast'],
    typingInterests: [
      'MERN Stack Development',
      'Responsive Web Interfaces',
      'UI/UX & Graphic Design',
      'React.js Applications',
      'Prompt Engineering',
    ],
    location: 'Guntur, Andhra Pradesh, India',
    phone: '+91 9014126625',
    email: 'aamatadimpulsaaly@gmail.com',
    linkedin: 'https://linkedin.com/in/dimpul-saaly-aamata',
    github: 'https://github.com/aamatadimpulsaaly',
    resumeUrl: '/Aamata_Dimpul_Saaly_Resume.pdf',
    heroIntro:
      'B.Tech Computer Science and Engineering undergraduate (9.27 CGPA) with completed internships in web development and graphic design. Passionate about building responsive React.js interfaces and full-stack MERN applications.',
    professionalSummary:
      'B.Tech Computer Science and Engineering undergraduate with a 9.27 CGPA and completed internships in web development and graphic design. Practical experience with responsive web interfaces and React.js projects, supported by knowledge of Node.js, Express.js and databases.',
    careerGoal:
      'Interested in frontend, web, full stack and MERN stack development internships, with additional interests in UI/UX design, graphic design and prompt engineering.',
  },
  aboutHighlights: [
    { value: '9.27', label: 'B.Tech CSE CGPA' },
    { value: '2', label: 'Completed Internships' },
    { value: '5', label: 'Hackathons Participated' },
  ],
  technicalInterests: [
    'Frontend Development',
    'Full Stack / MERN Stack',
    'Responsive Web Design',
    'UI/UX Design',
    'Graphic Design',
    'Prompt Engineering',
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: "Vignan's Lara Institute of Technology and Science",
      period: '2024 – 2028 (Expected)',
      score: 'CGPA: 9.27 / 10',
      note: 'Third year, second semester',
    },
    {
      degree: 'Intermediate (Class 12) – MPC',
      institution: 'NRI Junior College',
      period: '2024',
      score: '97.1%',
      note: '',
    },
    {
      degree: 'Secondary Education (Class 10)',
      institution: 'BHH Girls High School',
      period: '2022',
      score: '92.3%',
      note: '',
    },
  ],
  skillCategories: [
    { id: 'programming', title: 'Programming Languages', skills: ['Python', 'JavaScript', 'C', 'Java'] },
    {
      id: 'frontend',
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'React.js', 'Bootstrap', 'Tailwind CSS', 'Bulma', 'Responsive Web Design', 'Vite'],
    },
    {
      id: 'backend',
      title: 'Backend & Databases',
      skills: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'MERN Stack'],
    },
    {
      id: 'design',
      title: 'Design & AI',
      skills: ['Figma', 'Canva', 'Wireframing', 'UI Design', 'UX Design', 'Graphic Design', 'Prompt Engineering'],
    },
    { id: 'tools', title: 'Developer Tools', skills: ['Git', 'GitHub', 'VS Code', 'MySQL Workbench', 'Google Colab'] },
    {
      id: 'fundamentals',
      title: 'CS Fundamentals',
      skills: ['DSA', 'DBMS', 'Object-Oriented Programming', 'Operating Systems', 'Computer Networks'],
    },
  ],
  professionalSkills: [
    'Communication',
    'Teamwork & Collaboration',
    'Problem-Solving',
    'Critical Thinking',
    'Creativity',
    'Time Management',
    'Leadership',
    'Quick Learning',
    'Presentation Skills',
  ],
  languages: ['English', 'Telugu'],
  services: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      description:
        'Building clean, modular user interfaces with HTML5, CSS3, JavaScript, React.js, and Vite, paired with Bootstrap, Tailwind CSS, or Bulma.',
    },
    {
      id: 'fullstack',
      title: 'Full Stack Web Development',
      description:
        'Developing end-to-end web solutions combining React.js frontends with Node.js, Express.js REST APIs, MongoDB, and MySQL databases.',
    },
    {
      id: 'responsive',
      title: 'Responsive Website Development',
      description:
        'Creating adaptable layouts that stay crisp, accessible, and easy to navigate across desktop, tablet, and mobile viewports.',
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      description:
        'Translating ideas into structured wireframes and intuitive interface layouts using Figma and human-computer interaction principles.',
    },
    {
      id: 'graphic',
      title: 'Graphic Design',
      description:
        'Designing cohesive posters, flyers, logos, business cards, and infographics using Canva with clean typography and visual hierarchy.',
    },
    {
      id: 'webapps',
      title: 'Web Application Development',
      description:
        'Engineering interactive, component-driven web applications structured around reusable code, clear navigation, and smooth user flows.',
    },
  ],
  internships: [
    {
      company: 'Cognifyz Technologies',
      role: 'Web Development Intern',
      period: '24 Oct 2026 – 24 Nov 2026',
      status: 'Completed',
      summary:
        'Developed responsive web pages using HTML5, CSS3, JavaScript and Bulma, including interactive UI components and adaptable layouts.',
    },
    {
      company: 'Oasis Infobyte',
      role: 'Graphic Design Intern',
      period: '5 Nov 2026 – 5 Dec 2026',
      status: 'Completed',
      summary:
        'Designed posters, flyers, logos, business cards and infographics for graphic design assignments.',
    },
  ],
  certifications: [
    {
      issuer: 'NPTEL',
      items: [
        'Problem Solving Through Programming in C',
        'Programming in Modern C++',
        'Programming in Java',
        'Design and Implementation of Human Computer Interfaces',
        'Ground Improvement',
      ],
    },
    { issuer: 'Simplilearn', items: ['Python for Beginners', 'Data Structures and Algorithms in Python'] },
    { issuer: 'Cisco Networking Academy', items: ['HTML Essentials'] },
    { issuer: 'LetsUpgrade', items: ['React with AI Bootcamp', 'Prompt Engineering Bootcamp'] },
    { issuer: 'Canva', items: ['Canva Essentials', 'Graphic Design Essentials'] },
  ],
  hackathons: [
    'Adobe University Hackathon',
    'OOSC 4.0',
    'HackQuest: Code for Communities 2.0',
    'Bharatiya Antariksh Hackathon',
    'VJ Hackathon',
  ],
};

const initialProjects = [
  {
    title: 'UnityFeast',
    subtitle: 'Food Donation and Community Support Platform',
    category: 'Community Web App',
    description:
      'Web application focused on food donation and community support, aimed at addressing food waste and food insecurity.',
    detailedDescription:
      'UnityFeast is a responsive web application designed around food donation and community support. Built with React.js and Vite, it explores clear, accessible user flows aimed at helping reduce food waste and connect surplus food with community support initiatives.',
    highlights: [
      'Focused on addressing food waste and food insecurity through a web-based interface',
      'Built with modular React.js components and Vite for fast local development',
      'Structured using semantic HTML5, CSS3, and modern JavaScript',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite'],
    imageUrl: '/images/unityfeast-preview.svg',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    order: 1,
    status: 'Academic Project',
  },
  {
    title: 'Learn-Easy',
    subtitle: 'Tutorial Application',
    category: 'Educational Web App',
    description: 'Tutorial-based web application designed to support digital learning.',
    detailedDescription:
      'Learn-Easy is a tutorial-based web application created to support structured digital learning. Developed using React.js and Vite, it focuses on clean presentation, responsive layouts, and straightforward navigation for learners exploring educational content online.',
    highlights: [
      'Tutorial-focused layout built to support accessible digital learning',
      'Component-based frontend architecture powered by React.js and Vite',
      'Responsive styling built with HTML5, CSS3, and JavaScript',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vite'],
    imageUrl: '/images/learn-easy-preview.svg',
    githubUrl: '',
    liveUrl: '',
    featured: true,
    order: 2,
    status: 'Academic Project',
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME = 'Aamata Dimpul Saaly' } = process.env;
    if (ADMIN_EMAIL && ADMIN_PASSWORD) {
      const exists = await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() });
      if (!exists) {
        await Admin.create({ name: ADMIN_NAME, email: ADMIN_EMAIL.toLowerCase(), password: ADMIN_PASSWORD, role: 'admin' });
        console.log(`Admin created: ${ADMIN_EMAIL}`);
      }
    }

    const existingProfile = await PortfolioProfile.findOne({ key: 'main' });
    if (!existingProfile) {
      await PortfolioProfile.create(initialProfile);
      console.log('Seeded PortfolioProfile.');
    }

    for (const project of initialProjects) {
      if (!(await Project.findOne({ title: project.title }))) {
        await Project.create(project);
        console.log(`Seeded project: ${project.title}`);
      }
    }

    console.log('Database seeding completed.');
  } catch (error) {
    console.error('Database seeding failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();

import { 
  EducationItem, 
  SkillCategory, 
  ProjectItem, 
  AchievementItem, 
  CertificateItem, 
  ExtracurricularItem, 
  SocialLinks 
} from './types';

export const personalInfo = {
  name: 'Shraboni Majumder Borsha',
  title: 'Computer Science & Engineering Undergraduate',
  subtitle: 'Focusing on Artificial Intelligence, Machine Learning, and Software Systems',
  bio: 'I am a Computer Science & Engineering undergraduate student with a strong academic foundation and a genuine curiosity about intelligent systems. My current academic pursuits focus on understanding the theoretical foundations of machine learning, designing robust software structures, and solving algorithmic problems. Grounded in a continuous-learning mindset, I believe in demystifying complex concepts through practical, research-oriented project work and disciplined academic exploration.',
  location: 'Sylhet, Bangladesh',
};

export const educationData: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor of Science in Computer Science & Engineering',
    institution: 'Department of Computer Science & Engineering',
    location: 'Sylhet, Bangladesh',
    duration: '2023 — Present',
    cgpa: '3.70 / 4.00',
    courses: [
      'Data Structures',
      'Algorithms',
      'Database Management Systems',
      'Operating Systems',
      'Object-Oriented Programming',
      'Artificial Intelligence',
      'Machine Learning'
    ]
  },
  {
  id: 'edu-2',
  degree: 'Higher Secondary School Certificate (HSC) – Science',
  institution: "Govt. Women's College, Sylhet",
  location: 'Sylhet, Bangladesh',
  duration: '2020 — 2021',
  gpa: '5.00 / 5.00',
  courses: [
    'Mathematics',
    'Physics',
    'Chemistry',
    'Bangla'
  ]
}
];

export const skillsData: SkillCategory[] = [
  {
    id: 'skill-cat-1',
    category: 'Programming Languages',
    skills: ['Python', 'Java', 'SQL', 'C++', 'C']
  },
  {
    id: 'skill-cat-2',
    category: 'Web Technologies',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'TypeScript', 'React']
  },
  {
    id: 'skill-cat-3',
    category: 'AI & Data Science',
    skills: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow (Learning)', 'Matplotlib']
  },
  {
    id: 'skill-cat-4',
    category: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'PostgreSQL', 'Linux']
  }
];

export const projectsData: ProjectItem[] = [
 {
  id: 'proj-1',
  title: 'AI Note Summarizer & Quiz Generator',
  description: 'A Streamlit-based web application powered by Google Gemini that generates concise notes and interactive quizzes from user-provided text or study materials. Designed to help students learn more efficiently through AI-assisted content summarization and knowledge assessment.',
  technologies: [
    'Python',
    'Streamlit',
    'Google Gemini API',
    'HTML',
    'CSS'
  ],
  githubUrl: 'https://github.com/Shraboni2002-mjr/Streamlit-Gemini-Project',
  isFeatured: true
 },
 {
  id: 'proj-2',
  title: 'Student Management System',
  description: 'A full-stack web application developed to efficiently manage student records through CRUD operations. The system provides a user-friendly interface for adding, updating, viewing, and deleting student information while integrating a relational database for secure and organized data management.',
  technologies: [
    'HTML',
    'CSS',
    'JavaScript',
    'Python',
    'Flask',
    'MySQL',
    'SQLAlchemy'
  ],
  githubUrl: 'https://github.com/Shraboni2002-mjr/Student-Management-System',
  isFeatured: true
 },
  {
  id: 'proj-3',
  title: 'Talent Hub',
  description: 'A collaborative full-stack web application developed as a team project to connect talent, opportunities, and users through a modern web platform. Contributed to the development, implementation, and integration of key application features while collaborating using Git and GitHub.',
  technologies: [
    'React',
    'JavaScript',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Git',
    'GitHub'
  ],
  githubUrl: 'https://github.com/Durjoy-06/talent_hub',
  isFeatured: true,
  type: 'Team Project'
 }
];

export const achievementsData: AchievementItem[] = [
  {
  id: 'ach-1',
  title: 'Verbal Mention',
  organization: 'MUNMUN 2026 – United Nations Development Programme (UNDP)',
  year: '2026',
  description: 'Received a Verbal Mention while representing the Republic of Indonesia in the UNDP Committee. Recognized for diplomacy, policy research, negotiation, and public speaking during my first Model United Nations conference.',
  type: 'mun'
},
  {
  id: 'ach-2',
  title: 'Academic Excellence',
  organization: 'B.Sc. in Computer Science & Engineering',
  year: '2023 – Present',
  description: 'Maintaining a CGPA of 3.70/4.00 while consistently strengthening my foundation in computer science through coursework, programming, and hands-on projects.',
  type: 'academic'
},
 {
  id: 'ach-3',
  title: 'AI & Software Development Projects',
  organization: 'Personal & Academic Portfolio',
  year: '2025 – Present',
  description: 'Designed and developed multiple academic and personal projects, including AI-powered applications, machine learning solutions, and full-stack web applications using modern technologies.',
  type: 'academic'
}
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Intro to Machine Learning',
    organization: 'Kaggle',
    year: '2025', // Replace with the year you completed it
    credentialUrl: 'https://www.kaggle.com/learn/certification/shrabonimajumder/intro-to-machine-learning'
  },
  {
    id: 'cert-2',
    title: 'Pandas',
    organization: 'Kaggle',
    year: '2025', // Replace with the year you completed it
    credentialUrl: 'https://www.kaggle.com/learn/certification/shrabonimajumder/pandas'
  }
];

export const extracurricularsData: ExtracurricularItem[] = [
 {
  id: 'extra-1',
  title: 'Model United Nations',
  organization: 'MUNMUN 2026',
  description: 'Represented the Republic of Indonesia in the UNDP Committee and received a Verbal Mention.',
  icon: 'globe'
},
{
  id: 'extra-2',
  title: 'Cultural Activities',
  organization: 'School & University',
  description: 'Actively participated in singing and dance performances at various cultural programs and institutional events.',
  icon: 'music'
},
{
  id: 'extra-3',
  title: 'Dance Performance',
  organization: 'CSE Fest 2025',
  description: 'Performed in the cultural program of CSE Fest 2025, showcasing teamwork, stage confidence, and creative expression as part of a university event.',
  icon: 'music'
},
{
  id: 'extra-4',
  title: 'Team Collaboration',
  organization: 'Academic Projects',
  description: 'Collaborated with peers on software development projects, strengthening communication and teamwork skills.',
  icon: 'users'
}
];

export const socialLinks: SocialLinks = {
  email: 'shrabonimjr02@gmail.com',
  github: 'https://github.com/Shraboni2002-mjr',
  linkedin: 'https://www.linkedin.com/in/shraboni-mjr/',
  resumeUrl: '#resume' // In React we will handle a smooth modal viewer or premium interactive resume display
};

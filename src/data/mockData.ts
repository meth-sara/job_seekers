export interface Skill {
  name: string;
  proficiency: number;
  category: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  matchPercentage: number;
  description: string;
  requiredSkills: string[];
  salary: string;
}

export interface CareerPath {
  id: string;
  title: string;
  description: string;
  averageSalary: string;
  demandLevel: string;
  icon: string;
}

export interface RoadmapStep {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'locked';
  resources: { title: string; url: string }[];
  duration: string;
}

export interface CareerRoadmap {
  role: string;
  steps: RoadmapStep[];
}

export const mockSkills: Skill[] = [
  { name: 'HTML', proficiency: 85, category: 'Frontend' },
  { name: 'CSS', proficiency: 80, category: 'Frontend' },
  { name: 'JavaScript', proficiency: 75, category: 'Frontend' },
  { name: 'React', proficiency: 70, category: 'Frontend' },
  { name: 'Git', proficiency: 65, category: 'Tools' },
  { name: 'TypeScript', proficiency: 60, category: 'Frontend' },
  { name: 'Responsive Design', proficiency: 75, category: 'Frontend' },
];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'Remote',
    matchPercentage: 92,
    description: 'Build modern web applications using React and TypeScript',
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
    salary: '$70,000 - $95,000',
  },
  {
    id: '2',
    title: 'QA Engineer',
    company: 'QualityFirst Labs',
    location: 'New York, NY',
    matchPercentage: 78,
    description: 'Ensure software quality through testing and automation',
    requiredSkills: ['JavaScript', 'Testing', 'Git', 'Automation'],
    salary: '$65,000 - $85,000',
  },
  {
    id: '3',
    title: 'Data Analyst',
    company: 'DataDrive Solutions',
    location: 'San Francisco, CA',
    matchPercentage: 65,
    description: 'Analyze data trends and create insightful reports',
    requiredSkills: ['Python', 'SQL', 'Data Visualization', 'Excel'],
    salary: '$60,000 - $80,000',
  },
];

export const mockCareerPaths: CareerPath[] = [
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    description: 'Create stunning user interfaces and web experiences',
    averageSalary: '$70,000 - $120,000',
    demandLevel: 'High',
    icon: 'code',
  },
  {
    id: 'qa-engineer',
    title: 'QA Engineer',
    description: 'Ensure software quality through rigorous testing',
    averageSalary: '$65,000 - $100,000',
    demandLevel: 'Medium',
    icon: 'bug',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Transform data into actionable business insights',
    averageSalary: '$60,000 - $95,000',
    demandLevel: 'High',
    icon: 'chart',
  },
];

export const mockRoadmaps: Record<string, CareerRoadmap> = {
  'frontend-developer': {
    role: 'Frontend Developer',
    steps: [
      {
        id: '1',
        title: 'HTML & CSS Fundamentals',
        description: 'Master the building blocks of web development',
        status: 'completed',
        duration: '2-4 weeks',
        resources: [
          { title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
          { title: 'freeCodeCamp', url: 'https://www.freecodecamp.org' },
        ],
      },
      {
        id: '2',
        title: 'JavaScript Essentials',
        description: 'Learn modern JavaScript and ES6+ features',
        status: 'in-progress',
        duration: '4-6 weeks',
        resources: [
          { title: 'JavaScript.info', url: 'https://javascript.info' },
          { title: 'Eloquent JavaScript', url: 'https://eloquentjavascript.net' },
        ],
      },
      {
        id: '3',
        title: 'React Framework',
        description: 'Build interactive UIs with React',
        status: 'locked',
        duration: '6-8 weeks',
        resources: [
          { title: 'React Documentation', url: 'https://react.dev' },
          { title: 'React Tutorial', url: 'https://react.dev/learn' },
        ],
      },
      {
        id: '4',
        title: 'TypeScript',
        description: 'Add type safety to your JavaScript code',
        status: 'locked',
        duration: '3-4 weeks',
        resources: [
          { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/' },
        ],
      },
      {
        id: '5',
        title: 'Build Portfolio Projects',
        description: 'Create real-world projects to showcase your skills',
        status: 'locked',
        duration: '8-12 weeks',
        resources: [
          { title: 'Frontend Mentor', url: 'https://www.frontendmentor.io' },
        ],
      },
    ],
  },
  'qa-engineer': {
    role: 'QA Engineer',
    steps: [
      {
        id: '1',
        title: 'Software Testing Basics',
        description: 'Understand testing methodologies and principles',
        status: 'completed',
        duration: '2-3 weeks',
        resources: [
          { title: 'ISTQB Foundation', url: 'https://www.istqb.org' },
        ],
      },
      {
        id: '2',
        title: 'Manual Testing',
        description: 'Learn test case design and execution',
        status: 'in-progress',
        duration: '4-6 weeks',
        resources: [
          { title: 'Test Case Design', url: 'https://www.guru99.com' },
        ],
      },
      {
        id: '3',
        title: 'Test Automation',
        description: 'Automate tests with Selenium and Cypress',
        status: 'locked',
        duration: '6-8 weeks',
        resources: [
          { title: 'Selenium Docs', url: 'https://www.selenium.dev' },
          { title: 'Cypress Documentation', url: 'https://www.cypress.io' },
        ],
      },
      {
        id: '4',
        title: 'API Testing',
        description: 'Test REST APIs and web services',
        status: 'locked',
        duration: '3-4 weeks',
        resources: [
          { title: 'Postman Learning', url: 'https://learning.postman.com' },
        ],
      },
    ],
  },
  'data-analyst': {
    role: 'Data Analyst',
    steps: [
      {
        id: '1',
        title: 'Excel & Spreadsheets',
        description: 'Master data manipulation in Excel',
        status: 'completed',
        duration: '2-3 weeks',
        resources: [
          { title: 'Excel Tutorials', url: 'https://www.excel-easy.com' },
        ],
      },
      {
        id: '2',
        title: 'SQL Fundamentals',
        description: 'Query databases effectively',
        status: 'in-progress',
        duration: '4-6 weeks',
        resources: [
          { title: 'SQLBolt', url: 'https://sqlbolt.com' },
          { title: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
        ],
      },
      {
        id: '3',
        title: 'Python for Data Analysis',
        description: 'Use Python, Pandas, and NumPy',
        status: 'locked',
        duration: '6-8 weeks',
        resources: [
          { title: 'Python Data Science Handbook', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
        ],
      },
      {
        id: '4',
        title: 'Data Visualization',
        description: 'Create charts with Tableau and Power BI',
        status: 'locked',
        duration: '4-6 weeks',
        resources: [
          { title: 'Tableau Learning', url: 'https://www.tableau.com/learn' },
        ],
      },
    ],
  },
};

export const motivationalQuotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
];

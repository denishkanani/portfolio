import { PortfolioProfile } from '../types/portfolio';

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Denish Kanani',
  role: 'BCA Graduate · AI / ML · Data Scientist',
  location: 'Gujarat, India',
  availability: 'Open for AI / ML & Data Science roles',
  githubUsername: 'denishkanani',
  heroHeadline: 'Turning complex data and neural architectures into intelligent software.',
  heroSubheadline:
    'BCA graduate specializing in Machine Learning, Predictive Modeling, and Applied Data Science—building clean analytical pipelines, computer vision tools, and modern full-stack AI applications.',
  aboutHeadline: 'Engineering intelligence with mathematical clarity.',
  aboutBio: [
    'Focused on the intersection of statistical learning, deep neural architectures, and production software engineering. From feature engineering and exploratory data analysis to model deployment, every pipeline is built for accuracy, interpretability, and real-world speed.',
    'Grounded in a complete Bachelor of Computer Applications (BCA) degree from Veer Narmad South Gujarat University (VNSGU) across all six semesters, I transform raw datasets into actionable predictive systems and interactive AI-driven web applications.',
  ],
  metrics: [
    { value: '06', label: 'BCA Semesters Passed' },
    { value: 'VNSGU', label: 'University Graduate' },
    { value: '70%', label: '10th & 12th Board Result' },
    { value: 'AI / ML', label: 'Core Data Science Focus' },
  ],
  capabilities: [
    {
      index: '01.',
      title: 'Artificial Intelligence & ML',
      description:
        'Supervised & unsupervised learning, neural network fine-tuning, NLP workflows, and real-time inference APIs.',
      skills: ['Python', 'PyTorch', 'Scikit-Learn', 'Transformers', 'LLM Pipelines'],
    },
    {
      index: '02.',
      title: 'Data Science & Analytics',
      description:
        'Exploratory data analysis, statistical hypothesis testing, feature engineering, and high-clarity visual storytelling.',
      skills: ['Pandas', 'NumPy', 'SQL', 'Matplotlib & Seaborn', 'Feature Engineering'],
    },
    {
      index: '03.',
      title: 'Full-Stack Deployment',
      description:
        'Wrapping trained models into responsive React interfaces and scalable Express / FastAPI backend services.',
      skills: ['React & TypeScript', 'Node.js & Express', 'FastAPI', 'REST APIs', 'Model Serving'],
    },
  ],
  education: [
    {
      id: 'edu-10',
      stage: '01.',
      title: '10th Standard (SSC)',
      institution: 'Secondary School Examination',
      scoreLabel: 'Result',
      scoreValue: '70%',
      status: 'Pass',
    },
    {
      id: 'edu-12',
      stage: '02.',
      title: '12th Standard (HSC)',
      institution: 'Higher Secondary Examination',
      scoreLabel: 'Result',
      scoreValue: '70%',
      status: 'Pass',
    },
    {
      id: 'edu-bca',
      stage: '03.',
      title: 'Bachelor of Computer Applications (BCA)',
      institution: 'Veer Narmad South Gujarat University (VNSGU) · Semesters 1 to 6',
      scoreLabel: 'University',
      scoreValue: 'VNSGU',
      status: 'Pass',
      semesters: [
        {
          yearLabel: 'First Year',
          items: [
            { semester: 'Sem 1', status: 'Pass' },
            { semester: 'Sem 2', status: 'Pass' },
          ],
        },
        {
          yearLabel: 'Second Year',
          items: [
            { semester: 'Sem 3', status: 'Pass' },
            { semester: 'Sem 4', status: 'Pass' },
          ],
        },
        {
          yearLabel: 'Third Year',
          items: [
            { semester: 'Sem 5', status: 'Pass' },
            { semester: 'Sem 6', status: 'Pass' },
          ],
        },
      ],
    },
  ],
  socials: {
    email: 'mailto:denishkanani1@gmail.com',
    linkedin: 'https://www.linkedin.com/in/denish-kanani-232a6b26a',
    github: 'https://github.com/denishkanani',
    whatsapp: 'https://wa.me/919924202324',
    instagram: 'https://www.instagram.com/denish._2401/',
  },
};

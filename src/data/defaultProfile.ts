import { PortfolioProfile } from '../types/portfolio';

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Denish Kanani',
  role: 'BCA Graduate · Aspiring AI/ML Engineer · Deep Learning · Robotics',
  location: 'Gujarat, India',
  availability: 'Open to AI/ML, Python, Deep Learning & Robotics opportunities',
  githubUsername: 'denishkanani',
  heroHeadline: 'Building practical AI, machine learning and robotics projects with Python.',
  heroSubheadline:
    'BCA graduate focused on AI/ML Engineering, Deep Learning and Robotics. Learning by building Python projects in computer vision, sensor processing, sensor fusion, robot decision-making and document question answering.',
  aboutHeadline: 'Learning and building at the intersection of AI and Robotics.',
  aboutBio: [
    'I am a BCA graduate from Veer Narmad South Gujarat University (VNSGU), with all six semesters completed and passed. My main career focus is Artificial Intelligence and Machine Learning Engineering, while continuing to develop my understanding of Deep Learning and Robotics.',
    'I am a fresher with no professional employment experience yet. I build practical skills through Python-based projects and structured hands-on learning, including computer vision, sensor calibration and filtering, sensor fusion, finite-state-machine robot decisions, differential-drive simulation and odometry. I have also developed an experimental document question-answering project using retrieval and source citations.',
  ],
  metrics: [
    { value: 'BCA', label: 'Degree Completed · 2022–2025' },
    { value: 'AI / ML', label: 'Primary Career Focus' },
    { value: 'Deep Learning', label: 'Continuing Learning' },
    { value: 'Robotics', label: 'Hands-on Learning Track' },
  ],
  capabilities: [
    {
      index: '01.',
      title: 'AI / ML & Deep Learning',
      description:
        'Building foundational knowledge through Python practice, machine-learning concepts, neural-network exercises, PyTorch notebooks, and LLM / AI-agent projects.',
      skills: [
        'Python',
        'AI Fundamentals',
        'Machine Learning Fundamentals',
        'Neural Networks (Basic)',
        'Deep Learning (Learning)',
        'PyTorch (Learning)',
        'LLM & AI Agent Projects',
      ],
    },
    {
      index: '02.',
      title: 'Computer Vision & Robotics',
      description:
        'Practising image processing and robotics fundamentals through sensor simulations, perception exercises, robot decision logic, motion control and odometry.',
      skills: [
        'OpenCV',
        'Computer Vision Fundamentals',
        'Sensor Calibration & Filtering',
        'Sensor Fusion',
        'Finite State Machines',
        'Differential Drive',
        'Basic Odometry',
      ],
    },
    {
      index: '03.',
      title: 'Python, Data & Tools',
      description:
        'Working with data handling and visualisation while using a Linux-based development workflow and Git for version control.',
      skills: [
        'NumPy',
        'Pandas',
        'Matplotlib',
        'Data Analysis (Basic)',
        'Jupyter Notebook',
        'Git & GitHub',
        'Linux / Ubuntu',
      ],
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
      institution: 'Veer Narmad South Gujarat University (VNSGU) · 2022–2025',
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

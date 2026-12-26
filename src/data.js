
import { FaCss3Alt } from 'react-icons/fa'
import { RiOpenaiFill } from 'react-icons/ri'
import { VscVscode } from 'react-icons/vsc'

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiReactrouter,
  SiRedux,
  SiVite,
  SiAxios,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiMongoose,
  SiCloudinary,
  SiGit,
  SiGithub,
  SiPostman,
  SiGithubcopilot,
  SiAppwrite,
  SiClaude,
} from 'react-icons/si'

const env = import.meta.env

// Only HTTPS links are accepted.
const safe = (v) => {
  try {
    const u = new URL(v)
    return u.protocol === 'https:' ? u.href : ''
  } catch {
    return ''
  }
}

// Keeps only digits and a leading +.
const phoneDigits = (v) => v.replace(/[^\d+]/g, '')

const phone = (env.VITE_PHONE || '').trim()

// Social and contact links
export const links = {
  github: safe(env.VITE_GITHUB_URL),
  linkedin: safe(env.VITE_LINKEDIN_URL),
  email: (env.VITE_EMAIL || '').trim(),
  phone,
  phoneHref: phone ? `tel:${phoneDigits(phone)}` : '',

  currentAddress: (
    env.VITE_CURRENT_ADDRESS ||
    'HSR Layout, Bangalore, Karnataka, India'
  ).trim(),

  permanentAddress: (
    env.VITE_PERMANENT_ADDRESS ||
    'Dharakote, Berhampur, Ganjam, Odisha - 761107, India'
  ).trim(),
}

// Personal profile
export const profile = {
  name: 'Debasish Sahu',

  role: 'Full-Stack Developer | Generative AI & Agentic AI',

  location: 'Berhampur, Odisha, India',

  intro:
    'B.Tech Computer Science graduate with hands-on experience building full-stack web applications using React, Node.js, Express and MongoDB. Also exploring Generative AI and Agentic AI, including LLM integration, RAG, AI agents, LangChain, LangGraph and Model Context Protocol (MCP).',
}

// Portfolio projects
export const projects = [
  {
    title: 'VideoTube',
    type: 'Full-Stack Video Sharing Platform',
    art: 'video',

    summary:
      'A full-stack video sharing and social platform where creators can upload videos, manage their channels and interact with viewers.',

    features: [
      'User registration and login with JWT authentication in HTTP-only cookies',
      'Video uploads and thumbnail management using Cloudinary',
      'Search functionality by video title or description',
      'Likes, comments, subscriptions and channel profiles',
      'Avatar and cover image updates',
      'Dark/light theme and responsive user interface',
    ],

    stack: [
      'React',
      'Redux Toolkit',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Cloudinary',
    ],

    live: safe(env.VITE_VIDEOTUBE_LIVE),
    repo: safe(env.VITE_VIDEOTUBE_REPO),
  },

  {
    title: 'TaskFlow',
    type: 'Full-Stack Task Management Application',
    art: 'task',

    summary:
      'A MERN-based task management application to organize personal work, track progress, manage priorities and keep deadlines in view.',

    features: [
      'User registration and login with JWT authentication in HTTP-only cookies',
      'Create, view, update and delete tasks',
      'Task status management: To Do, In Progress and Done',
      'Priority levels and optional due dates',
      'Protected routes and user-specific task management',
    ],

    stack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
    ],

    live: safe(env.VITE_TASKFLOW_LIVE),
    repo: safe(env.VITE_TASKFLOW_REPO),
  },

  {
    title: 'Mega Blog',
    type: 'Full-Stack Blog Application',
    art: 'blog',

    summary:
      'A dynamic blog application with authentication, post management and a rich text editor, built using React and Appwrite.',

    features: [
      'User authentication and authorization',
      'Create, read, update and delete blog posts',
      'Rich content writing using TinyMCE',
      'Form handling with React Hook Form',
      'State management using Redux Toolkit',
      'Responsive interface across devices',
    ],

    stack: [
      'React',
      'Appwrite',
      'Redux Toolkit',
      'React Router',
      'Tailwind CSS',
      'TinyMCE',
      'React Hook Form',
    ],

    live: safe(env.VITE_MEGABLOG_LIVE),
    repo: safe(env.VITE_MEGABLOG_REPO),
  },

  {
    title: 'AI Chatbot Using JavaScript',
    type: 'Generative AI Application',
    art: 'ai',

    summary:
      'A full-stack AI chatbot that integrates Large Language Models with LangChain agents and Tavily Search to generate intelligent responses and support web search.',

    features: [
      'Integrated an LLM for AI-powered conversations',
      'Implemented LangChain agents with Tavily Search for web search capabilities',
      'Built REST API communication between React frontend and Express backend using Axios',
      'Managed chat state and asynchronous API requests using Redux Toolkit and createAsyncThunk',
      'Designed a responsive conversational interface for user prompts and AI-generated responses',
    ],

    stack: [
      'React',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Redux Toolkit',
      'Node.js',
      'Express.js',
      'LangChain',
      'LLMs',
      'Tavily Search',
      'Axios',
    ],

    live: safe('https://chatbot-client-j3nn.onrender.com/'),

    repo: safe(
      'https://github.com/DebasishSahu-programmer/AI-Chatbot'
    ),
  },
]

// Technical skills
export const skillGroups = [
  {
    title: 'Languages',
    items: [
      ['HTML5', SiHtml5, '#e34f26'],
      ['CSS3', FaCss3Alt, '#1572b6'],
      ['JavaScript', SiJavascript, '#f7df1e'],
    ],
  },

  {
    title: 'Frontend Development',
    items: [
      ['React.js', SiReact, '#61dafb'],
      ['Tailwind CSS', SiTailwindcss, '#38bdf8'],
      ['React Router', SiReactrouter, '#f44250'],
      ['Redux Toolkit', SiRedux, '#764abc'],
      ['Vite', SiVite, '#a855f7'],
      ['Axios', SiAxios, '#5a29e4'],
    ],
  },

  {
    title: 'Backend Development',
    items: [
      ['Node.js', SiNodedotjs, '#5fa04e'],
      ['Express.js', SiExpress, 'currentColor'],
      ['REST APIs', SiPostman, '#ff6c37'],
      ['JWT Authentication', SiJsonwebtokens, '#d63aff'],
      ['Appwrite', SiAppwrite, '#f02e65'],
    ],
  },

  {
    title: 'Database and Cloud',
    items: [
      ['MongoDB', SiMongodb, '#47a248'],
      ['Mongoose', SiMongoose, '#c0392b'],
      ['Cloudinary', SiCloudinary, '#3448c5'],
    ],
  },

  {
    title: 'Generative AI',
    items: [
      ['Generative AI', RiOpenaiFill, '#10a37f'],
      ['Large Language Models (LLMs)', RiOpenaiFill, '#10a37f'],
      ['LLM Integration', RiOpenaiFill, '#10a37f'],
      ['Prompt Engineering', RiOpenaiFill, '#10a37f'],
      ['Retrieval-Augmented Generation (RAG)', RiOpenaiFill, '#10a37f'],
      ['Chunking & Embeddings', RiOpenaiFill, '#10a37f'],
      ['Vector Databases', RiOpenaiFill, '#10a37f'],
    ],
  },

  {
    title: 'Agentic AI',
    items: [
      ['AI Agent Development', RiOpenaiFill, '#10a37f'],
      ['AI Agent Tool Calling', RiOpenaiFill, '#10a37f'],
      ['LangChain', RiOpenaiFill, '#10a37f'],
      ['LangGraph', RiOpenaiFill, '#10a37f'],
      ['Short-term & Long-term Memory', RiOpenaiFill, '#10a37f'],
      ['Human-in-the-Loop (HITL)', RiOpenaiFill, '#10a37f'],
      ['MCP (Model Context Protocol)', RiOpenaiFill, '#10a37f'],
      ['MCP Host, Client & Server', RiOpenaiFill, '#10a37f'],
    ],
  },

  {
    title: 'Developer Tools',
    items: [
      ['Git', SiGit, '#f05032'],
      ['GitHub', SiGithub, 'currentColor'],
      ['Postman', SiPostman, '#ff6c37'],
      ['VS Code', VscVscode, '#2f80ed'],
      ['Claude', SiClaude, '#d97757'],
      ['ChatGPT', RiOpenaiFill, '#10a37f'],
      ['GitHub Copilot', SiGithubcopilot, 'currentColor'],
    ],
  },
]

// Further learning and development goals
export const learning = [
  ['Advanced AI Agent Workflows', 'Learning'],
  ['Building End-to-End AI Applications', 'Goal'],
  ['Deploying LLM-powered Applications', 'Goal'],
  ['Advanced RAG Implementations', 'Goal'],
  ['Production-ready Agentic AI Systems', 'Goal'],
]

// Education
export const education = [
  {
    school: 'Kalam Institute of Technology',
    degree: 'B.Tech, Computer Science & Engineering',
    place: 'Berhampur, India',
    when: 'Dec 2021 - May 2025',
    score: 'GPA 8.65 / 10',
  },

  {
    school: 'Gyana Vikash HS School',
    degree: 'Intermediate',
    place: 'Chatrapura, India',
    when: 'March 2020',
    score: '59.33%',
  },

  {
    school: 'Panchayat High School',
    degree: 'Matriculation',
    place: 'Alarigada, India',
    when: 'February 2018',
    score: '83.5%',
  },
]

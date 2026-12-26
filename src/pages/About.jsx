
import { Link } from 'react-router'
import {
  FiBriefcase,
  FiCode,
  FiCpu,
  FiCheckCircle,
  FiArrowRight,
} from 'react-icons/fi'
import { profile } from '../data.js'

const roles = [
  [
    'Software Engineer',
    'Build and ship features across the frontend and backend.',
  ],
  [
    'Associate Software Engineer',
    'Learn from a team, take on tasks and grow professionally.',
  ],
  [
    'Software Developer',
    'Write clean, maintainable code for real-world applications.',
  ],
  [
    'Full-Stack Developer',
    'Build React interfaces and Node.js APIs together.',
  ],
]

const strengths = [
  [
    FiCode,
    'Full-Stack Development',
    'Experience building applications using React, Node.js, Express and MongoDB.',
  ],
  [
    FiCheckCircle,
    'Backend & Authentication',
    'REST APIs, JWT authentication, HTTP-only cookies and protected routes.',
  ],
  [
    FiCpu,
    'Generative AI & Agentic AI',
    'Exploring LLM integration, AI agents, tool calling, LangChain and LangGraph.',
  ],
]

const aiKnowledge = [
  'RAG: Chunking, embeddings, vector databases and retrieval.',
  'LangGraph Memory: Short-term and long-term memory.',
  'Human-in-the-Loop: Human approval and intervention in agent workflows.',
  'MCP: Model Context Protocol, including Host, Client and Server architecture.',
  'AI Agents: Tool calling, agent workflows and decision-making using LangChain and LangGraph.',
]

export default function About() {
  return (
    <section className="wrap page">
      <div className="narrow">
        <h1>About me</h1>

        <p className="lead">
          I'm a B.Tech Computer Science graduate from {profile.location}.
          I enjoy turning ideas into practical web applications
          and exploring how AI can make applications more intelligent.
        </p>

        <p>
          My projects cover the full MERN stack: REST APIs with
          Node.js and Express, JWT authentication stored in
          HTTP-only cookies, MongoDB schemas with Mongoose,
          and responsive React interfaces with Redux Toolkit
          and Tailwind CSS. I test my APIs using Postman
          before connecting them to the frontend.
        </p>

        <p>
          Alongside Full-Stack Development, I have explored
          Generative AI and Agentic AI, including LLM integration,
          RAG, AI agent workflows, LangChain, LangGraph and MCP.
          I use AI tools such as Claude, ChatGPT and GitHub Copilot
          to support development while understanding the code
          I build.
        </p>
      </div>

      <div className="about-strengths">
        {strengths.map(([Icon, title, text]) => (
          <div key={title} className="panel">
            <span className="cc-icon">
              <Icon />
            </span>

            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <div className="narrow note learn">
        <h3>Generative AI & Agentic AI Knowledge</h3>

        <p>
          I have studied the following concepts as part of
          my journey into building AI-powered applications:
        </p>

        <ul>
          {aiKnowledge.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p>
          I continue to strengthen my knowledge by exploring
          practical implementations and building projects.
        </p>
      </div>

      <div className="open-roles">
        <h2>
          <FiBriefcase /> Open to these roles
        </h2>

        <p className="lead">
          I'm looking for my first full-time software role
          where I can contribute to real-world projects,
          learn from experienced developers and grow as an engineer.
        </p>

        <div className="roles-grid">
          {roles.map(([title, text]) => (
            <div key={title} className="role-card">
              <b>{title}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div className="row">
          <Link className="btn primary" to="/contact">
            Get in touch <FiArrowRight />
          </Link>

          <Link className="btn" to="/resume">
            View resume
          </Link>
        </div>
      </div>

      <div className="narrow">
        <p className="meta">
          Languages I speak: English, Hindi, Odia.
        </p>
      </div>
    </section>
  )
}

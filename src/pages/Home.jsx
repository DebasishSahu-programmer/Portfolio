import { Link } from 'react-router'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowRight, FiDownload, FiCode, FiServer, FiCpu } from 'react-icons/fi'
import photo from '../assets/Debasish_img.png'
import { links, profile, projects } from '../data.js'

const openRoles = [
  'Software Engineer',
  'Associate Software Engineer',
  'Software Developer',
  'Full-Stack Developer',
]

const stats = [
  [projects.length, 'Projects built'],
  ['8.65', 'B.Tech GPA out of 10'],
  ['MERN', 'Full-stack development'],
  ['Agentic AI', 'RAG, MCP & AI agents'],
]

const services = [
  [FiCode, 'Frontend', 'Responsive interfaces with React, Redux Toolkit and Tailwind CSS.'],
  [FiServer, 'Backend', 'REST APIs with Node.js, Express, MongoDB and JWT authentication.'],
  [FiCpu, 'Generative AI', 'LLM-powered features with LangChain, LangGraph and tool calling.'],
]

const socials = [
  [links.github, 'GitHub', FaGithub],
  [links.linkedin, 'LinkedIn', FaLinkedinIn],
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero wrap">
        <div className="hero-text">
          <p className="pill">
            <i /> Open to work: entry-level and associate roles
          </p>

          <h1>Hi, I'm {profile.name}.</h1>
          <h2>{profile.role}</h2>
          <p className="lead">{profile.intro}</p>

          <div className="role-chips" aria-label="Roles I'm open to">
            {openRoles.map((role) => (
              <span key={role} className="tag">
                {role}
              </span>
            ))}
          </div>

          <div className="row">
            <Link className="btn primary" to="/projects">
              View projects <FiArrowRight aria-hidden="true" />
            </Link>

            <a className="btn" href="/DebasishSahu_Resume.pdf" download>
              <FiDownload aria-hidden="true" /> Download resume
            </a>

            {socials.map(
              ([url, label, Icon]) =>
                url && (
                  <a
                    key={label}
                    className="btn square"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                )
            )}
          </div>
        </div>

        <div className="hero-photo">
          <img
            src={photo}
            alt="Portrait of Debasish Sahu"
            width="470"
            height="588"
          />
        </div>
      </section>

      {/* Highlights */}
      <section className="wrap stats">
        {stats.map(([value, label]) => (
          <div key={label}>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </section>

      {/* What I do */}
      <section className="wrap">
        <h2>What I do</h2>

        <div className="about-strengths">
          {services.map(([Icon, title, text]) => (
            <div key={title} className="panel">
              <span className="cc-icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="wrap home-cta">
        <div>
          <h2>Hiring for a software role?</h2>
          <p>
            I'm ready to start as a Software Engineer or Associate Software
            Engineer. I enjoy building full-stack applications and adding
            Generative AI capabilities to them. Explore my projects or get in
            touch directly.
          </p>
        </div>

        <div className="row">
          <Link className="btn primary" to="/contact">
            Contact me <FiArrowRight aria-hidden="true" />
          </Link>
          <Link className="btn" to="/about">
            About me
          </Link>
        </div>
      </section>
    </>
  )
}

import { skillGroups } from '../data.js'

const aiConcepts = [
  {
    title: 'RAG (Retrieval-Augmented Generation)',
    description:
      'Understanding document chunking, embeddings, vector databases and retrieval to provide LLMs with relevant external knowledge.',
  },
  {
    title: 'LangGraph Memory',
    description:
      'Understanding short-term and long-term memory to maintain context and preserve information across agent interactions.',
  },
  {
    title: 'Human-in-the-Loop (HITL)',
    description:
      'Implementing human approval and intervention in agent workflows before executing important actions.',
  },
  {
    title: 'MCP (Model Context Protocol)',
    description:
      'Understanding MCP architecture, including Hosts, Clients and Servers, and how AI applications connect with external tools and resources.',
  },
  {
    title: 'AI Agents & Tool Calling',
    description:
      'Working with LangChain and LangGraph to build AI agents that make decisions, call tools and execute workflows.',
  },
]

export default function Skills() {
  return (
    <section className="wrap page">
      <h1>Skills</h1>

      <p className="lead">
        My technical skills across Full-Stack Development,
        Generative AI and Agentic AI.
      </p>

      {skillGroups.map((g) => (
        <div key={g.title} className="group">
          <h3>{g.title}</h3>

          <div className="skills">
            {g.items.map(([name, Icon, color]) => (
              <div key={name} className="skill">
                <Icon
                  style={{ color }}
                  aria-hidden="true"
                />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="note learn">
        <h3>Generative AI & Agentic AI Concepts</h3>

        <p>
          I have explored key concepts in Generative AI and Agentic AI,
          focusing on building AI-powered applications, connecting
          external tools and managing context in AI agent workflows.
        </p>

        <ul>
          {aiConcepts.map((concept) => (
            <li key={concept.title}>
              <strong>{concept.title}</strong>
              <p>{concept.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}


import { skillGroups, learning } from '../data.js'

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
        <h3>Currently learning: RAG & MCP</h3>

        <p>
          I have been exploring Generative AI, LLM integration,
          AI agents, tool calling, LangChain and LangGraph.
          Currently, I am expanding my knowledge of RAG
          (Retrieval-Augmented Generation) and MCP
          (Model Context Protocol) to build more capable
          AI-powered applications.
        </p>

        <ul>
          {learning.map(([t, s]) => (
            <li key={t}>
              <span className={`status ${s.toLowerCase()}`}>
                {s}
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

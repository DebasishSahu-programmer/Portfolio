const frames = {
  video: ['#4f46e5', '#db2777'],
  task: ['#0891b2', '#4f46e5'],
  blog: ['#c026d3', '#ea580c'],
  ai: ['#0f766e', '#4338ca'],
}

const titles = {
  video: 'VideoTube',
  task: 'TaskFlow',
  blog: 'Mega Blog',
  ai: 'AI Chatbot',
}

/* Video sharing: player, up-next list and channel */
function Video() {
  return (
    <g>
      <rect x="32" y="54" width="232" height="120" rx="8" fill="#1e293b" />
      <circle cx="148" cy="108" r="24" fill="#fff" />
      <path d="M141 96l20 12-20 12z" fill="#e11d48" />
      <rect x="44" y="158" width="208" height="4" rx="2" fill="#475569" />
      <rect x="44" y="158" width="92" height="4" rx="2" fill="#f43f5e" />
      <circle cx="136" cy="160" r="5" fill="#f43f5e" />

      <circle cx="44" cy="196" r="12" fill="#a78bfa" />
      <rect x="62" y="188" width="96" height="6" rx="3" fill="#e2e8f0" />
      <rect x="62" y="200" width="60" height="5" rx="2.5" fill="#64748b" />
      <rect x="190" y="185" width="74" height="22" rx="11" fill="#e11d48" />
      <text x="227" y="200" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
        Subscribe
      </text>

      {['#6366f1', '#0ea5e9', '#f59e0b'].map((color, i) => (
        <g key={color}>
          <rect x="276" y={54 + i * 55} width="92" height="34" rx="6" fill={color} />
          <path d={`M317 ${64 + i * 55}l12 7-12 7z`} fill="#fff" />
          <rect x="276" y={93 + i * 55} width="70" height="5" rx="2.5" fill="#64748b" />
        </g>
      ))}
    </g>
  )
}

/* Task manager: Kanban board */
function Task() {
  const columns = [
    ['To Do', '#f43f5e', 3],
    ['In Progress', '#f59e0b', 2],
    ['Done', '#22c55e', 3],
  ]

  return (
    <g>
      {columns.map(([name, color, count], i) => (
        <g key={name} transform={`translate(${32 + i * 114} 54)`}>
          <rect width="108" height="160" rx="8" fill="#1e293b" />
          <circle cx="12" cy="14" r="4" fill={color} />
          <text x="22" y="18" fill="#f1f5f9" fontSize="11" fontWeight="700">
            {name}
          </text>

          {Array.from({ length: count }, (_, j) => (
            <g key={j} transform={`translate(8 ${28 + j * 43})`}>
              <rect width="92" height="36" rx="6" fill="#fff" />
              <rect x="8" y="8" width="28" height="5" rx="2.5" fill={color} />
              <rect x="8" y="19" width="62" height="4" rx="2" fill="#94a3b8" />
              <rect x="8" y="27" width="42" height="4" rx="2" fill="#cbd5e1" />
              {name === 'Done' && (
                <path d="M74 11l4 4 7-8" stroke="#16a34a" strokeWidth="2.5" fill="none" />
              )}
            </g>
          ))}
        </g>
      ))}
    </g>
  )
}

/* Blog: rich text editor */
function Blog() {
  return (
    <g>
      <rect x="32" y="52" width="336" height="24" rx="6" fill="#1e293b" />
      {['B', 'I', 'U', 'H1'].map((tool, i) => (
        <text key={tool} x={46 + i * 26} y="68" fill="#cbd5e1" fontSize="11" fontWeight="700">
          {tool}
        </text>
      ))}
      <rect x="298" y="55" width="64" height="18" rx="9" fill="#c026d3" />
      <text x="330" y="67" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">
        Publish
      </text>

      <rect x="32" y="84" width="336" height="132" rx="8" fill="#fff" />
      <text x="46" y="106" fill="#0f172a" fontSize="14" fontWeight="800">
        My first blog post
      </text>
      <rect x="46" y="118" width="128" height="84" rx="6" fill="#fed7aa" />
      <circle cx="150" cy="138" r="10" fill="#f97316" />
      <path d="M46 202l40-48 28 30 18-18 42 36z" fill="#a21caf" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x="188" y={120 + i * 15} width={i % 3 === 2 ? 110 : 164} height="6" rx="3" fill="#cbd5e1" />
      ))}
    </g>
  )
}

/* AI chatbot: chat and RAG pipeline */
function Ai() {
  const steps = [
    ['PDF', '#fb7185'],
    ['Chunks', '#fbbf24'],
    ['Embed', '#c4b5fd'],
    ['Vectors', '#7dd3fc'],
    ['LLM', '#6ee7b7'],
  ]

  return (
    <g>
      <rect x="200" y="52" width="168" height="26" rx="13" fill="#6366f1" />
      <text x="284" y="69" textAnchor="middle" fill="#fff" fontSize="11">
        Summarise my PDF
      </text>

      <circle cx="44" cy="100" r="12" fill="#34d399" />
      <text x="44" y="104" textAnchor="middle" fill="#064e3b" fontSize="10" fontWeight="800">
        AI
      </text>
      <rect x="64" y="86" width="220" height="62" rx="12" fill="#1e293b" />
      <rect x="78" y="98" width="188" height="6" rx="3" fill="#cbd5e1" />
      <rect x="78" y="111" width="150" height="6" rx="3" fill="#94a3b8" />
      <rect x="78" y="126" width="72" height="14" rx="7" fill="#0f172a" />
      <text x="114" y="136" textAnchor="middle" fill="#fb7185" fontSize="9">
        Source: PDF
      </text>

      <text x="200" y="171" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontWeight="700" letterSpacing="2">
        RAG PIPELINE
      </text>
      {steps.map(([label, color], i) => (
        <g key={label}>
          <rect x={32 + i * 70} y="182" width="56" height="32" rx="8" fill="#0f172a" stroke={color} strokeWidth="2" />
          <text x={60 + i * 70} y="202" textAnchor="middle" fill={color} fontSize="10" fontWeight="700">
            {label}
          </text>
          {i < steps.length - 1 && (
            <path d={`M${90 + i * 70} 198h10m-4-4 4 4-4 4`} stroke="#94a3b8" strokeWidth="2" fill="none" />
          )}
        </g>
      ))}
    </g>
  )
}

const scenes = { video: Video, task: Task, blog: Blog, ai: Ai }

export default function Art({ type }) {
  const key = scenes[type] ? type : 'video'
  const [a, b] = frames[key]
  const Scene = scenes[key]
  const id = `gradient-${key}`

  return (
    <svg
      viewBox="0 0 400 240"
      role="img"
      aria-label={`${titles[key]} project illustration`}
      className="art"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>

      <rect width="400" height="240" fill={`url(#${id})`} />

      {/* Shared app window */}
      <rect x="20" y="16" width="360" height="208" rx="12" fill="#0b1220" />
      {['#f87171', '#fbbf24', '#34d399'].map((color, i) => (
        <circle key={color} cx={36 + i * 14} cy="32" r="4" fill={color} />
      ))}
      <text x="200" y="36" textAnchor="middle" fill="#94a3b8" fontSize="11">
        {titles[key]}
      </text>

      <Scene />
    </svg>
  )
}
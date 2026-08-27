import { useId } from 'react'

/*
  Generated cover art for a project card.

  Rather than an abstract pattern, each cover renders a simplified mockup of
  what the project actually is: a storefront gets a product grid, a dashboard
  gets charts, an AI assistant gets a chat thread. The mockup is chosen from
  the project's own category and tags, so a new project picks up the right
  artwork with no extra data to maintain.

  Colours come from the two stops already on each project's `bg` gradient, so
  the artwork stays on-brand without a second palette.

  Private projects get a lock badge on the artwork itself, so the card reads
  as confidential from the grid without reaching the note underneath.
*/

// 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(239,68,68,0.1))'
//   -> [[245,158,11], [239,68,68]]
function parseStops(bg) {
  const stops = [...String(bg).matchAll(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/g)]
    .map(m => [Number(m[1]), Number(m[2]), Number(m[3])])
  if (stops.length >= 2) return [stops[0], stops[1]]
  if (stops.length === 1) return [stops[0], stops[0]]
  return [[99, 102, 241], [139, 92, 246]]
}

const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a})`
const rgb = ([r, g, b]) => `rgb(${r},${g},${b})`

const W = 400
const H = 220

// Light UI palette for the mockup interiors - reads as a real screenshot
// against the dark card.
const PANEL = '#f9fafb'
const LINE = '#d8dee9'
const SOFT = '#e8ecf2'
const DIM = '#aab4c4'

/* -- Mockup interiors. Each draws inside a 320x140 box at the origin. -- */

function Storefront({ a, initials }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="20" fill="#fff" />
      <text x="10" y="13.5" fontFamily="'Space Grotesk', sans-serif" fontSize="9" fontWeight="700" fill={a}>
        {initials}
      </text>
      {[46, 76, 106].map(x => (
        <rect key={x} x={x} y="8" width="22" height="4" rx="2" fill={DIM} />
      ))}
      <circle cx="304" cy="10" r="5" fill={a} opacity="0.85" />
      <line x1="0" y1="20" x2="320" y2="20" stroke={LINE} strokeWidth="1" />

      <rect x="0" y="20" width="320" height="46" fill={a} opacity="0.14" />
      <rect x="14" y="32" width="120" height="7" rx="3.5" fill={a} opacity="0.75" />
      <rect x="14" y="44" width="86" height="4" rx="2" fill={DIM} />
      <rect x="14" y="53" width="44" height="9" rx="4.5" fill={a} />
      <rect x="216" y="27" width="90" height="32" rx="4" fill="#fff" opacity="0.75" />

      {[10, 112, 214].map((x, i) => (
        <g key={x}>
          <rect x={x} y="74" width="96" height="42" rx="4" fill={SOFT} />
          <rect x={x + 22} y="86" width="52" height="20" rx="3" fill={a} opacity={0.3 + i * 0.12} />
          <rect x={x} y="121" width="60" height="4.5" rx="2.25" fill={DIM} />
          <rect x={x} y="130" width="28" height="4.5" rx="2.25" fill={a} opacity="0.7" />
        </g>
      ))}
    </g>
  )
}

function Dashboard({ a, initials }) {
  const pts = '0,26 22,16 44,21 66,7 88,13 110,3'
  return (
    <g>
      <rect x="0" y="0" width="52" height="140" fill="#111827" />
      <text x="10" y="16" fontFamily="'Space Grotesk', sans-serif" fontSize="8" fontWeight="700" fill={a}>
        {initials}
      </text>
      {[30, 42, 54, 66, 78].map((y, i) => (
        <rect key={y} x="10" y={y} width={i === 1 ? 30 : 22} height="4" rx="2"
          fill={i === 1 ? a : '#4b5563'} />
      ))}

      <rect x="52" y="0" width="268" height="18" fill="#fff" />
      <rect x="62" y="7" width="46" height="5" rx="2.5" fill={DIM} />
      <circle cx="306" cy="9" r="5" fill={SOFT} />
      <line x1="52" y1="18" x2="320" y2="18" stroke={LINE} strokeWidth="1" />

      {[60, 150, 240].map((x, i) => (
        <g key={x}>
          <rect x={x} y="26" width="70" height="30" rx="4" fill="#fff" stroke={LINE} />
          <rect x={x + 8} y="33" width="24" height="4" rx="2" fill={DIM} />
          <rect x={x + 8} y="42" width={34 - i * 6} height="7" rx="3.5" fill={a} opacity="0.8" />
        </g>
      ))}

      <rect x="60" y="64" width="150" height="66" rx="4" fill="#fff" stroke={LINE} />
      <g transform="translate(74 88)">
        <polyline points={`${pts} 110,34 0,34`} fill={a} opacity="0.13" stroke="none" />
        <polyline points={pts} fill="none" stroke={a} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      <rect x="220" y="64" width="90" height="66" rx="4" fill="#fff" stroke={LINE} />
      {[0, 1, 2, 3, 4].map(i => {
        const h = 8 + ((i * 13) % 34)
        return <rect key={i} x={230 + i * 15} y={118 - h} width="9" height={h} rx="2" fill={a} opacity={0.4 + i * 0.12} />
      })}
    </g>
  )
}

function Chat({ a, initials }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="140" fill={PANEL} />
      <rect x="0" y="0" width="320" height="20" fill="#fff" />
      <circle cx="14" cy="10" r="6" fill={a} opacity="0.85" />
      <text x="26" y="13.5" fontFamily="'Space Grotesk', sans-serif" fontSize="8" fontWeight="700" fill="#475569">
        {initials}
      </text>
      <line x1="0" y1="20" x2="320" y2="20" stroke={LINE} strokeWidth="1" />

      <rect x="14" y="30" width="150" height="22" rx="8" fill={SOFT} />
      <rect x="24" y="37" width="110" height="4" rx="2" fill={DIM} />
      <rect x="24" y="44" width="78" height="4" rx="2" fill={DIM} />

      <rect x="166" y="58" width="140" height="22" rx="8" fill={a} opacity="0.85" />
      <rect x="176" y="65" width="100" height="4" rx="2" fill="#fff" opacity="0.75" />
      <rect x="176" y="72" width="62" height="4" rx="2" fill="#fff" opacity="0.55" />

      <rect x="14" y="86" width="176" height="26" rx="8" fill={SOFT} />
      <rect x="24" y="92" width="130" height="4" rx="2" fill={DIM} />
      <rect x="24" y="101" width="30" height="6" rx="3" fill={a} opacity="0.55" />
      <rect x="58" y="101" width="30" height="6" rx="3" fill={a} opacity="0.4" />

      <rect x="14" y="120" width="292" height="14" rx="7" fill="#fff" stroke={LINE} />
      <circle cx="297" cy="127" r="4.5" fill={a} />
    </g>
  )
}

function Mobile({ a, initials }) {
  return (
    <g>
      <g opacity="0.4" transform="translate(196 16)">
        <rect width="78" height="124" rx="10" fill="#0f172a" />
        <rect x="4" y="4" width="70" height="116" rx="7" fill={PANEL} />
        <rect x="4" y="4" width="70" height="22" rx="7" fill={a} opacity="0.7" />
      </g>
      <g transform="translate(112 8)">
        <rect width="92" height="132" rx="12" fill="#0f172a" />
        <rect x="5" y="5" width="82" height="122" rx="9" fill={PANEL} />
        <rect x="5" y="5" width="82" height="28" rx="9" fill={a} opacity="0.9" />
        <text x="14" y="23" fontFamily="'Space Grotesk', sans-serif" fontSize="8" fontWeight="700" fill="#fff">
          {initials}
        </text>
        <circle cx="78" cy="19" r="4" fill="#fff" opacity="0.7" />
        {[40, 60, 80].map((y, i) => (
          <g key={y}>
            <rect x="12" y={y} width="68" height="15" rx="4" fill="#fff" stroke={LINE} />
            <circle cx="21" cy={y + 7.5} r="4" fill={a} opacity={0.35 + i * 0.2} />
            <rect x="29" y={y + 4} width="34" height="3.4" rx="1.7" fill={DIM} />
            <rect x="29" y={y + 9} width="20" height="3" rx="1.5" fill={SOFT} />
          </g>
        ))}
        <rect x="5" y="106" width="82" height="21" fill="#fff" />
        <line x1="5" y1="106" x2="87" y2="106" stroke={LINE} strokeWidth="1" />
        {[18, 37, 56, 75].map((x, i) => (
          <circle key={x} cx={x} cy="116" r="3.4" fill={i === 0 ? a : DIM} />
        ))}
      </g>
    </g>
  )
}

function DesignKit({ a, c2, initials }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="140" fill={PANEL} />
      <text x="12" y="18" fontFamily="'Space Grotesk', sans-serif" fontSize="9" fontWeight="700" fill={a}>
        {initials}
      </text>
      <rect x="12" y="26" width="60" height="4" rx="2" fill={DIM} />

      {[0, 1, 2, 3, 4, 5].map(i => (
        <rect key={i} x={12 + i * 34} y="40" width="28" height="28" rx="6"
          fill={i % 2 ? c2 : a} opacity={0.28 + i * 0.13} />
      ))}

      <rect x="12" y="80" width="104" height="10" rx="3" fill="#475569" opacity="0.75" />
      <rect x="12" y="95" width="76" height="6.5" rx="3" fill={DIM} />
      <rect x="12" y="106" width="92" height="4.5" rx="2.25" fill={SOFT} />
      <rect x="12" y="116" width="64" height="4.5" rx="2.25" fill={SOFT} />

      <rect x="132" y="78" width="60" height="18" rx="9" fill={a} />
      <rect x="200" y="78" width="60" height="18" rx="9" fill="none" stroke={a} strokeWidth="1.5" />
      <rect x="132" y="104" width="128" height="22" rx="5" fill="#fff" stroke={LINE} />
      <circle cx="145" cy="115" r="5" fill={a} opacity="0.5" />
      <rect x="156" y="112" width="60" height="5" rx="2.5" fill={DIM} />
      <rect x="270" y="78" width="38" height="48" rx="5" fill="#fff" stroke={LINE} />
    </g>
  )
}

function Website({ a, initials }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="140" fill="#fff" />
      <text x="12" y="14" fontFamily="'Space Grotesk', sans-serif" fontSize="9" fontWeight="700" fill={a}>
        {initials}
      </text>
      {[54, 84, 114, 144].map(x => (
        <rect key={x} x={x} y="8" width="22" height="4" rx="2" fill={DIM} />
      ))}
      <rect x="266" y="5" width="42" height="11" rx="5.5" fill={a} />
      <line x1="0" y1="22" x2="320" y2="22" stroke={LINE} strokeWidth="1" />

      <rect x="60" y="36" width="200" height="9" rx="4.5" fill="#475569" opacity="0.8" />
      <rect x="92" y="51" width="136" height="9" rx="4.5" fill={a} opacity="0.75" />
      <rect x="110" y="67" width="100" height="4.5" rx="2.25" fill={DIM} />
      <rect x="132" y="80" width="56" height="13" rx="6.5" fill={a} />

      {[16, 122, 228].map((x, i) => (
        <g key={x}>
          <rect x={x} y="104" width="76" height="30" rx="5" fill={PANEL} stroke={LINE} />
          <circle cx={x + 14} cy="115" r="6" fill={a} opacity={0.3 + i * 0.18} />
          <rect x={x + 25} y="111" width="40" height="4" rx="2" fill={DIM} />
          <rect x={x + 25} y="119" width="28" height="3.6" rx="1.8" fill={SOFT} />
          <rect x={x + 8} y="126" width="58" height="3.4" rx="1.7" fill={SOFT} />
        </g>
      ))}
    </g>
  )
}

function DataTable({ a, initials }) {
  const status = [a, '#f59e0b', '#10b981', a, '#64748b']
  return (
    <g>
      <rect x="0" y="0" width="320" height="140" fill={PANEL} />
      <rect x="0" y="0" width="320" height="22" fill="#fff" />
      <text x="12" y="15" fontFamily="'Space Grotesk', sans-serif" fontSize="8.5" fontWeight="700" fill={a}>
        {initials}
      </text>
      <rect x="52" y="7" width="80" height="9" rx="4.5" fill={SOFT} />
      <rect x="252" y="6" width="56" height="11" rx="5.5" fill={a} />
      <line x1="0" y1="22" x2="320" y2="22" stroke={LINE} strokeWidth="1" />

      <rect x="0" y="22" width="320" height="16" fill="#eef2f7" />
      {[12, 92, 168, 238].map(x => (
        <rect key={x} x={x} y="28" width="34" height="4" rx="2" fill={DIM} />
      ))}

      {[0, 1, 2, 3, 4].map(i => {
        const y = 44 + i * 19
        return (
          <g key={i}>
            <rect x="0" y={y} width="320" height="18" fill={i % 2 ? '#fff' : 'transparent'} />
            <circle cx="19" cy={y + 9} r="5" fill={a} opacity={0.2 + i * 0.12} />
            <rect x="30" y={y + 6} width="46" height="4.4" rx="2.2" fill={DIM} />
            <rect x="92" y={y + 6} width="56" height="4.4" rx="2.2" fill={SOFT} />
            <rect x="168" y={y + 6} width="40" height="4.4" rx="2.2" fill={SOFT} />
            <rect x="238" y={y + 3.5} width="44" height="10" rx="5" fill={status[i]} opacity="0.28" />
            <circle cx="248" cy={y + 8.5} r="2.6" fill={status[i]} />
            <line x1="0" y1={y + 18} x2="320" y2={y + 18} stroke={LINE} strokeWidth="0.6" />
          </g>
        )
      })}
    </g>
  )
}

function SearchUI({ a, initials }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="140" fill={PANEL} />
      <rect x="0" y="0" width="320" height="20" fill="#fff" />
      <text x="12" y="13.5" fontFamily="'Space Grotesk', sans-serif" fontSize="8.5" fontWeight="700" fill={a}>
        {initials}
      </text>
      <line x1="0" y1="20" x2="320" y2="20" stroke={LINE} strokeWidth="1" />

      <rect x="14" y="30" width="292" height="22" rx="11" fill="#fff" stroke={a} strokeWidth="1.4" />
      <circle cx="31" cy="41" r="4.6" fill="none" stroke={a} strokeWidth="1.6" />
      <line x1="34.5" y1="44.5" x2="38" y2="48" stroke={a} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="46" y="39" width="120" height="4.4" rx="2.2" fill={DIM} />

      {[62, 92, 116].map((y, i) => (
        <g key={y}>
          <rect x="14" y={y} width="292" height={i === 0 ? 24 : 18} rx="5"
            fill="#fff" stroke={i === 0 ? a : LINE} strokeWidth={i === 0 ? 1.4 : 1} />
          <rect x="24" y={y + 6} width={i === 0 ? 92 : 70} height="4.4" rx="2.2" fill={DIM} />
          {i === 0 && <rect x="120" y={y + 6} width="54" height="4.4" rx="2.2" fill={a} opacity="0.45" />}
          {i === 0 && <rect x="24" y={y + 15} width="150" height="3.6" rx="1.8" fill={SOFT} />}
          <rect x={i === 0 ? 258 : 262} y={y + 5} width="38" height="7" rx="3.5" fill={a}
            opacity={i === 0 ? 0.5 : 0.22} />
        </g>
      ))}
    </g>
  )
}

/* -- Pick a mockup from what the project actually is ------------------- */

const MOCKUPS = {
  storefront: Storefront,
  dashboard: Dashboard,
  chat: Chat,
  mobile: Mobile,
  design: DesignKit,
  website: Website,
  table: DataTable,
  search: SearchUI,
}

function pickMockup(category = '', tags = []) {
  const c = String(category).toLowerCase()
  const t = tags.map(x => String(x).toLowerCase())
  const any = (...words) => words.some(w => c.includes(w))

  if (t.includes('figma') || any('design system', 'product design', 'ui kit')) return 'design'
  if (any('mobile', 'app')) return 'mobile'
  if (any('voice', 'assistant', 'agent', 'chat')) return 'chat'
  if (any('search', 'rag')) return 'search'
  if (any('dashboard', 'analytics', 'crm', 'hrms', 'portal')) return 'dashboard'
  if (t.includes('shopify') || any('store', 'commerce', 'storefront', 'shop')) return 'storefront'
  if (any('logistics', 'realtime', 'service', 'automation', 'workflow')) return 'table'
  if (t.includes('wordpress') || any('website', 'marketing')) return 'website'
  return 'dashboard'
}

/* -- Cover ------------------------------------------------------------ */

export default function ProjectCover({ title, initials, bg, isPrivate, category, tags = [] }) {
  const uid = useId().replace(/:/g, '')
  const gradId = `cv-${uid}`
  const shadeId = `sh-${uid}`
  const clipId = `cl-${uid}`
  const [c1, c2] = parseStops(bg)
  const accent = rgb(c1)
  const Mockup = MOCKUPS[pickMockup(category, tags)] || Website

  return (
    <svg
      className="project-cover"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${title} interface preview${isPrivate ? ' — private client project' : ''}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={rgba(c1, 0.9)} />
          <stop offset="100%" stopColor={rgba(c2, 0.55)} />
        </linearGradient>
        <linearGradient id={shadeId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect y="20" width="320" height="140" />
        </clipPath>
      </defs>

      {/* brand-tinted backdrop */}
      <rect width={W} height={H} fill="#0a1020" />
      <rect width={W} height={H} fill={`url(#${gradId})`} />
      <rect width={W} height={H} fill={`url(#${shadeId})`} />

      {/* floating browser window */}
      <g transform="translate(40 32)">
        <rect x="0" y="5" width="320" height="160" rx="9" fill="rgba(2,6,18,0.4)" />
        <rect width="320" height="160" rx="9" fill="#0f172a" />

        <path d="M0 9a9 9 0 0 1 9-9h302a9 9 0 0 1 9 9v11H0Z" fill="#1e293b" />
        {['#ef4444', '#f59e0b', '#22c55e'].map((f, i) => (
          <circle key={f} cx={12 + i * 11} cy="10" r="3" fill={f} opacity="0.85" />
        ))}
        <rect x="52" y="5.5" width="120" height="9" rx="4.5" fill="#0f172a" />

        <g clipPath={`url(#${clipId})`}>
          <g transform="translate(0 20)">
            <Mockup a={accent} c2={rgb(c2)} initials={initials} />
          </g>
        </g>

        <rect width="320" height="160" rx="9" fill="none" stroke="rgba(255,255,255,0.14)" />
      </g>

      {isPrivate && (
        <g transform="translate(14 14)">
          <rect width="146" height="27" rx="13.5" fill="rgba(8,12,24,0.82)" />
          <rect width="146" height="27" rx="13.5" fill="none" stroke="rgba(248,250,252,0.3)" strokeWidth="1" />
          <g transform="translate(12 7)" stroke="rgba(248,250,252,0.9)" strokeWidth="1.3" fill="none">
            <rect x="0.6" y="5" width="10" height="7.5" rx="1.8" />
            <path d="M3 5V3.4a2.6 2.6 0 0 1 5.2 0V5" />
          </g>
          <text
            x="31"
            y="14.5"
            dominantBaseline="central"
            fontFamily="'Inter', sans-serif"
            fontSize="9"
            fontWeight="600"
            letterSpacing="1.1"
            fill="rgba(248,250,252,0.9)"
          >
            PRIVATE PROJECT
          </text>
        </g>
      )}
    </svg>
  )
}

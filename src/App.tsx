import { useState, useRef } from 'react'
import { Lock, Play, Pause, Volume2 } from 'lucide-react'

// ─── Design Tokens (Purple's exact language) ─────────────────────────────────
// Background: #000000  |  Accent: #FF4D00 (orange-red)  |  White: #FFFFFF
// Body: Serif  |  Headings: Sans-serif bold all-caps  |  Mono: technical labels

const PASSWORD = "anand2026"

const INSIGHTS = [
  {
    id: 1,
    concept: "FINISH-LINE AGENT",
    tagline: "Your AI agent that finishes what it starts — or tries again",
    problem: "Across r/AI_Agents, Hacker News, and r/GrowthHacking — over 3,400 discussions repeat the same complaint: AI agents complete 90% of a task, then fail on the final step. The last 10% kills the value. Nobody has solved this with a guarantee.",
    solution: "A guarantee model: if an agent workflow fails on step N, it retries automatically, escalates to a human for clarification, and never gives up without trying. The brand is simple — we finish what we start.",
    confidence: 78,
    priceTarget: "$99-297/mo",
    segment: "B2B · SMB operators, founders",
    wtpSignal: "r/SaaS confirmed $400-900/mo willingness",
    stack: "GPT-4o + Gmail API + Calendar + Retry logic + Slack escalation",
    buildTime: "3 weeks",
    status: "Build",
    onFire: true,
  },
  {
    id: 2,
    concept: "DAILY COGNITIVE OFFLOAD",
    tagline: "Wake up to three priorities and ten pre-drafted emails",
    problem: "The morning is the highest-anxiety part of the day for operators. What do I actually do today? People are paying virtual assistants $400-900/month to answer this question. AI can do it for $99.",
    solution: "An AI that reads your calendar, emails, and tasks before you wake up. Hands you: 3 priorities, pre-drafted responses to urgent emails, and a 2-minute brief on anything that happened overnight. Every morning.",
    confidence: 85,
    priceTarget: "$99-297/mo",
    segment: "B2B · Executives, operators, founders",
    wtpSignal: "r/SaaS: 'I'd pay $400/mo for this' — confirmed in thread",
    stack: "GPT-4o + Gmail + Google Calendar + Notion API",
    buildTime: "2 weeks",
    status: "Build",
    onFire: false,
  },
  {
    id: 3,
    concept: "CLIENT FEEDBACK → DEV TICKETS",
    tagline: "Drop a Loom. Get Jira tickets. Done.",
    problem: "Every indie hacker, consultant, and product agency spends 2-3 hours/week manually converting client feedback Looms, Slack threads, and emails into structured dev tickets. This is pure data entry that AI can own.",
    solution: "Drop a Loom video link or an email thread. Get back a structured Jira/Linear ticket with priority, acceptance criteria, and context — in under 3 minutes. One-click export.",
    confidence: 82,
    priceTarget: "$49-149/mo",
    segment: "B2B · Dev agencies, product teams, consultants",
    wtpSignal: "r/startups: 'I spend 3 hours a day on data entry AI could fix' — hundreds of upvotes",
    stack: "GPT-4o + Whisper API + Linear/Jira API",
    buildTime: "2 weeks",
    status: "Build",
    onFire: false,
  },
  {
    id: 4,
    concept: "SCREEN CONSUMPTION AUDITOR",
    tagline: "Not how long — but what your screen is doing to your mind",
    problem: "Screen Time tells you how long you used Instagram. It doesn't tell you that 60% of what you consumed was anxiety-inducing, 25% entertainment, 15% educational — and your mix is destroying your morning focus. Nobody has built the interpretation layer.",
    solution: "An AI that observes your digital consumption patterns for 2 weeks, then gives you a weekly 'consumption nutrition label': your mix, how it's affecting your energy and focus, and what to swap. Built on behavioral science, not just data.",
    confidence: 45,
    priceTarget: "$15-25/mo",
    segment: "B2C · Knowledge workers, ages 22-40",
    wtpSignal: "Sharif Shameem '28 Tools' list — HN confirmed gap",
    stack: "GPT-4 Vision + Screen recording API + Behavioral science framework",
    buildTime: "6-8 weeks",
    status: "Deferred",
    onFire: false,
  },
]

// ─── Audio Hook ─────────────────────────────────────────────────────────────
function useAudio(src: string) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const toggle = () => {
    if (!audioRef.current) audioRef.current = new Audio(src)
    const a = audioRef.current
    if (playing) { a.pause(); a.currentTime = 0; setPlaying(false) }
    else { a.play().catch(() => {}); setPlaying(true) }
    a.onended = () => setPlaying(false)
  }
  return { playing, toggle }
}

// ─── Password Screen ─────────────────────────────────────────────────────────
function PasswordScreen({ onEnter }: { onEnter: () => void }) {
  const [v, setV] = useState("")
  const [err, setErr] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      if (v === PASSWORD) { localStorage.setItem("dash_auth", "1"); onEnter() }
      else { setErr(true); setLoading(false); setTimeout(() => setErr(false), 2000) }
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#000000' }}>
      <div className="w-full max-w-xs px-6">
        {/* Orange accent line top */}
        <div className="w-px h-12 mx-auto mb-8" style={{ background: 'linear-gradient(180deg, #FF4D00, transparent)' }} />
        <h1 className="text-white font-bold text-xl tracking-[0.15em] uppercase text-center mb-1"
          style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: '18px', letterSpacing: '0.15em' }}>
          Anand's Lab
        </h1>
        <p className="text-center mb-10" style={{ color: 'rgba(255,255,255,0.25)', fontSize: '11px', letterSpacing: '0.1em', fontFamily: 'Inter, system-ui, sans-serif', textTransform: 'uppercase' }}>
          Intelligence Platform
        </p>
        <form onSubmit={submit} className="space-y-3">
          <input
            type="password" value={v} onChange={e => setV(e.target.value)} placeholder="Access code"
            autoFocus
            className={`w-full text-center tracking-[0.3em] rounded-lg py-3.5 px-4 text-sm transition-all focus:outline-none ${err ? 'border border-red-500/50' : 'border border-white/10'} border-white/10 bg-white/5 text-white placeholder-white/20 focus:border-white/30`}
            style={{ fontFamily: 'Inter, system-ui, sans-serif', background: 'rgba(255,255,255,0.05)' }}
          />
          {err && <p className="text-center" style={{ color: 'rgba(255,77,0,0.7)', fontSize: '11px', fontFamily: 'Inter, system-ui, sans-serif' }}>Incorrect code</p>}
          <button type="submit" disabled={loading}
            className="w-full rounded-lg py-3.5 text-sm font-medium transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
            style={{ background: '#FF4D00', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif', letterSpacing: '0.08em' }}>
            {loading
              ? <span className="inline-block w-4 h-4 border border-white/70 border-t-transparent rounded-full animate-spin" />
              : 'Enter'}
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(() => localStorage.getItem("dash_auth") === "1")
  const [activeTab, setActiveTab] = useState<'all' | 'build' | 'defer'>('all')
  const { playing, toggle } = useAudio("/audio/overview.mp3")

  const buildCount = INSIGHTS.filter(i => i.status === 'Build').length
  const filtered = activeTab === 'all' ? INSIGHTS
    : activeTab === 'build' ? INSIGHTS.filter(i => i.status === 'Build')
    : INSIGHTS.filter(i => i.status === 'Deferred')

  if (!authed) return <PasswordScreen onEnter={() => setAuthed(true)} />

  return (
    <div className="min-h-screen" style={{ background: '#000000', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <div className="sticky top-0 z-20" style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-md mx-auto px-6 pt-5 pb-4">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-white font-bold tracking-[0.12em] uppercase" style={{ fontSize: '14px' }}>Anand's Lab</h1>
              <p className="text-white/20" style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '2px' }}>
                {buildCount} concepts · {INSIGHTS.length} reports
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={toggle}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all"
                style={{
                  background: playing ? 'rgba(255,77,0,0.15)' : 'rgba(255,255,255,0.06)',
                  color: playing ? '#FF4D00' : 'rgba(255,255,255,0.45)',
                  border: playing ? '1px solid rgba(255,77,0,0.3)' : '1px solid rgba(255,255,255,0.1)',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}>
                {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {playing ? 'Playing' : 'Overview'}
              </button>
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-neutral-900 text-xs font-bold" style={{ background: '#FF4D00' }}>A</div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'To Build', value: buildCount, color: '#FF4D00' },
              { label: 'Deferred', value: INSIGHTS.filter(i => i.status === 'Deferred').length, color: 'rgba(255,255,255,0.3)' },
              { label: 'Confidence', value: '78%', color: '#FF4D00' },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '9px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{s.label}</p>
                <p style={{ color: s.color, fontSize: '18px', fontWeight: '700', letterSpacing: '0.02em' }}>{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-md mx-auto px-6 pb-4 flex gap-1">
          {(['all', 'build', 'defer'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: activeTab === t ? '#fff' : 'transparent',
                color: activeTab === t ? '#000' : 'rgba(255,255,255,0.3)',
                fontFamily: 'Inter, system-ui, sans-serif',
                letterSpacing: '0.06em',
                border: activeTab === t ? '1px solid transparent' : '1px dashed rgba(255,255,255,0.15)',
              }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-md mx-auto px-6 py-8 pb-28">
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p style={{ color: 'rgba(255,255,255,0.15)', fontSize: '13px' }}>Nothing here yet.</p>
          </div>
        ) : filtered.map(insight => (
          <div key={insight.id} className="mb-14">
            {/* Concept header */}
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-2 h-2 rounded-full" style={{ background: insight.status === 'Build' ? '#FF4D00' : 'rgba(255,255,255,0.2)' }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: '600' }}>
                    {insight.status === 'Build' ? '— Build Now' : '— Deferred'}
                  </span>
                  {insight.onFire && (
                    <span className="text-xs px-2 py-0.5 rounded-sm font-mono" style={{ background: 'rgba(255,77,0,0.12)', color: '#FF4D00', fontSize: '9px', letterSpacing: '0.05em' }}>
                      ON FIRE
                    </span>
                  )}
                </div>
                <h2 style={{ color: '#fff', fontSize: '15px', fontWeight: '700', letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: '1.3' }}>
                  {insight.concept}
                </h2>
                <p style={{ color: 'rgba(255,77,0,0.9)', fontSize: '12px', marginTop: '3px', fontStyle: 'italic', lineHeight: '1.5' }}>
                  {insight.tagline}
                </p>
              </div>
            </div>

            {/* Body sections */}
            <div className="ml-5" style={{ borderLeft: '1px solid rgba(255,77,0,0.25)', paddingLeft: '20px' }}>
              <div className="mb-5">
                <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '6px' }}>The Problem</p>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: '1.7', fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                  {insight.problem}
                </p>
              </div>

              <div className="mb-5">
                <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '6px' }}>The Solution</p>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', lineHeight: '1.7', fontFamily: 'Georgia, serif' }}>
                  {insight.solution}
                </p>
              </div>

              {/* Data row */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div>
                  <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Target Price</p>
                  <p style={{ color: '#fff', fontSize: '18px', fontWeight: '700' }}>{insight.priceTarget}</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Confidence</p>
                  <p style={{ color: '#fff', fontSize: '18px', fontWeight: '700' }}>{insight.confidence}%</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Segment</p>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', lineHeight: '1.4' }}>{insight.segment}</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(255,77,0,0.7)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>Build Time</p>
                  <p style={{ color: '#fff', fontSize: '14px', fontWeight: '600' }}>{insight.buildTime}</p>
                </div>
              </div>

              {/* WTP signal */}
              <div className="mb-5">
                <p style={{ color: 'rgba(255,77,0,0.5)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>WTP Signal</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
                  "{insight.wtpSignal}"
                </p>
              </div>

              {/* Tech stack */}
              <div>
                <p style={{ color: 'rgba(255,77,0,0.5)', fontSize: '9px', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: '600', marginBottom: '6px' }}>Tech Stack</p>
                <div className="flex flex-wrap gap-1.5">
                  {insight.stack.split(' + ').map(tech => (
                    <span key={tech} className="px-2 py-1 rounded text-xs" style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.45)', fontFamily: 'Georgia, serif', fontSize: '11px', border: '1px solid rgba(255,255,255,0.08)' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} />
          </div>
        ))}

        {/* Footer */}
        <div className="text-center pt-8">
          <div className="inline-flex items-center gap-2" style={{ color: 'rgba(255,255,255,0.1)', fontSize: '10px', letterSpacing: '0.1em' }}>
            <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,77,0,0.4))' }} />
            Max · Anand's execution engine
            <div style={{ width: '20px', height: '1px', background: 'linear-gradient(90deg, rgba(255,77,0,0.4), transparent)' }} />
          </div>
        </div>
      </main>
    </div>
  )
}

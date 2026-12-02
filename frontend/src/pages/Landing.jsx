import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

const SunIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
)

const MoonIcon = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

const MenuIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="8" x2="20" y2="8" />
    <line x1="4" y1="16" x2="20" y2="16" />
  </svg>
)

const CloseIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const Landing = () => {
  const navigate = useNavigate()
  const { userData } = useSelector((state) => state.user)

  const [theme, setTheme] = useState(() => {
    try {
      const qTheme = new URLSearchParams(window.location.search).get('theme')
      if (qTheme === 'light' || qTheme === 'dark') return qTheme
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  const isDark = theme === 'dark'

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch (err) {
        console.error('Failed to save theme in localStorage:', err)
      }
      return next
    })
  }

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Floating Hero IDE View Mode controlled by the frosted glass dock
  const [heroView, setHeroView] = useState('workspace') // 'workspace' | 'terminal' | 'preview'

  // Architecture Service Inspector
  const services = useMemo(
    () => ({
      gateway: {
        name: 'API Gateway',
        role: 'Ingress, Rate Limiting, and Session Verification',
        desc: 'Routes every client request across internal microservices, enforces strict login rate limits, and validates cached session tokens before proxying.',
        protocol: 'HTTP Edge Proxy',
        flow: 'Browser Client -> Gateway -> Microservice',
        spec: `{
  "service": "gateway",
  "auth": "Cached session lookup + CORS origin policy",
  "rate_limiting": "Global API quota + strict login lockout",
  "routing": "Reverse proxy with header forwarding"
}`
      },
      auth: {
        name: 'Authentication Service',
        role: 'OAuth Providers, Credentials, and Session Store',
        desc: 'Handles email/password authentication alongside social OAuth, issuing HTTP-only session cookies backed by an in-memory session store.',
        protocol: 'REST / Token Auth',
        flow: 'Gateway -> Auth Service -> Data Store + Cache',
        spec: `{
  "service": "auth",
  "providers": ["OAuth 2.0", "Salted password hash"],
  "session_store": "HTTP-only session cookie",
  "database": "Persistent User collection"
}`
      },
      ai: {
        name: 'Autonomous AI Agent',
        role: 'Multi-File Code Synthesis',
        desc: 'Orchestrates multi-step code generation and editing using an agentic state graph connected to hosted reasoning models and workspace file tools.',
        protocol: 'State Graph / SSE',
        flow: 'Editor Prompt -> Agent Tools -> Management VFS',
        spec: `{
  "service": "ai",
  "orchestration": "Multi-step state-graph pipeline",
  "provider": "Hosted reasoning model router",
  "tools": ["getTree", "getFile", "createFile", "updateFile", "deleteFile"]
}`
      },
      management: {
        name: 'File Management VFS',
        role: 'Virtual Filesystem Tree and Persistence',
        desc: 'Maintains hierarchical folders and file contents per project in persistent storage, serving structured directory trees to both the editor and AI agent.',
        protocol: 'REST / Tree Store',
        flow: 'Browser Editor / AI Agent -> Management -> Storage',
        spec: `{
  "service": "management",
  "model": "Hierarchical File & Folder schema",
  "operations": ["buildTree", "read", "write", "rename", "delete"],
  "sync": "Bidirectional sync with terminal container"
}`
      },
      terminal: {
        name: 'Interactive Cloud Terminal',
        role: 'Sandboxed PTY Shell over WebSockets',
        desc: 'Spawns an interactive shell streamed full-duplex to the browser over WebSockets, while scrubbing sensitive keys and syncing file changes back to the tree.',
        protocol: 'WebSocket / PTY',
        flow: 'Browser Shell -> WebSocket Stream -> Container PTY',
        spec: `{
  "service": "terminal",
  "pty": "Interactive container bash session",
  "transport": "Full-duplex WebSocket stream",
  "security": "Regex secret redaction on sensitive keys"
}`
      },
      project: {
        name: 'Project Workspace Service',
        role: 'Project Lifecycle and Bookmarking',
        desc: 'Creates, lists, stars, and deletes user workspaces with cache invalidation so workspace dashboards load directly from memory.',
        protocol: 'REST / Cache Layer',
        flow: 'Dashboard -> Gateway -> Project Service -> Storage',
        spec: `{
  "service": "project",
  "cache": "Per-user project and bookmark cache keys",
  "storage": "Persistent Project schema",
  "operations": ["create", "list", "star", "delete"]
}`
      },
      payment: {
        name: 'Billing & Subscriptions',
        role: 'Checkout and Quota Governance',
        desc: 'Creates checkout orders, verifies cryptographic payment signatures, and manages active subscription plans across developer accounts.',
        protocol: 'REST / Billing API',
        flow: 'Pricing Page -> Payment Service -> Signature Check',
        spec: `{
  "service": "payment",
  "provider": "Orders & Subscriptions Engine",
  "verification": "Cryptographic signature check",
  "storage": "Order & Subscription collections"
}`
      }
    }),
    []
  )

  const [activeServiceKey, setActiveServiceKey] = useState('gateway')
  const activeService = services[activeServiceKey] || services.gateway

  // Workflow Comparison Scenarios
  const [comparisonKey, setComparisonKey] = useState('refactor')
  const comparisons = useMemo(
    () => ({
      refactor: {
        label: 'Multi-File Editing',
        summary: 'The AI agent invokes workspace file tools directly instead of leaving code snippets trapped in a chat sidebar.',
        conventionalTitle: 'Manual copy and paste across tabs',
        conventionalBody: 'Developers copy snippets out of a chat pane, locate each matching file by hand, and manually fix broken relative imports.',
        bhashaTitle: 'Direct workspace tool execution',
        bhashaBody: 'The agent inspects the project tree, reads target files, and writes coordinated updates straight into your workspace tree and editor buffer.'
      },
      setup: {
        label: 'Environment Setup',
        summary: 'Open an existing cloud workspace in your browser with the editor, file tree, and shell already wired together.',
        conventionalTitle: 'Local toolchain drift and setup delays',
        conventionalBody: 'Cloning repositories, aligning local runtime versions, provisioning databases locally, and debugging OS-specific build errors.',
        bhashaTitle: 'Browser-ready workspace stack',
        bhashaBody: 'Authenticate once and open your browser editor, project tree, and cloud PTY shell from any machine without installing local runtimes.'
      },
      preview: {
        label: 'Execution Loop',
        summary: 'Editor buffers, terminal output, and application previews stay synchronized inside a single browser surface.',
        conventionalTitle: 'Fragmented windows and terminal switching',
        conventionalBody: 'Alt-tabbing constantly between an editor window, detached terminal tabs, and an external browser window to verify every edit.',
        bhashaTitle: 'Unified browser workspace',
        bhashaBody: 'Edit source code in the browser editor, run commands over the cloud terminal, and inspect rendered output side by side in one workspace.'
      }
    }),
    []
  )

  // Interactive Sandboxed CLI Tryout
  const [replHistory, setReplHistory] = useState([
    { type: 'comment', text: '# Interactive workspace command preview. Type help to inspect available commands.' },
    { type: 'cmd', text: '$ bhasha status' },
    { type: 'out', text: 'gateway / auth / project / management / ai / terminal / payment' }
  ])
  const [replInput, setReplInput] = useState('')
  const terminalEndRef = useRef(null)

  const runReplCommand = (rawCmd) => {
    const cmd = rawCmd.trim()
    let output = ''
    if (cmd === 'bhasha status' || cmd.includes('--status')) {
      output = 'gateway / auth / project / management / ai / terminal / payment'
    } else if (cmd === 'ls' || cmd.startsWith('ls ')) {
      output = 'gateway/   services/   shared/   frontend/   package.json'
    } else if (cmd === 'cat workspace.json') {
      output = '{\n  "editor": "Multi-buffer syntax & code intelligence",\n  "terminal": "Full-duplex container PTY over WebSockets",\n  "agent": "Multi-step state-graph file synthesis",\n  "cache": "In-memory session & workspace cache",\n  "storage": "Persistent document & tree store"\n}'
    } else if (cmd === 'bhasha build') {
      output = 'Compiling workspace client bundle...\nProduction bundle compiled cleanly.'
    } else if (cmd === 'help') {
      output = 'Commands: bhasha status, ls, cat workspace.json, bhasha build, clear'
    } else {
      output = `Executed: ${cmd}`
    }

    setReplHistory((prev) => [...prev, { type: 'cmd', text: `$ ${cmd}` }, { type: 'out', text: output }])
    setTimeout(() => {
      if (terminalEndRef.current) {
        terminalEndRef.current.scrollTop = terminalEndRef.current.scrollHeight
      }
    }, 40)
  }

  const handleReplSubmit = (e) => {
    e.preventDefault()
    if (!replInput.trim()) return
    if (replInput.trim() === 'clear') {
      setReplHistory([])
      setReplInput('')
      return
    }
    runReplCommand(replInput)
    setReplInput('')
  }

  const [ctaEmail, setCtaEmail] = useState('')
  const handleCtaSubmit = (e) => {
    e.preventDefault()
    navigate(userData ? '/home' : '/login')
  }

  const primaryCtaLabel = userData ? 'Open Workspace' : 'Launch IDE'

  // Palette tokens: Obsidian studio dark / Crisp architectural neutral light (zero cream)
  const pageBg = isDark ? 'bg-[#07080b] text-zinc-100' : 'bg-[#f4f5f7] text-zinc-900'
  const surfaceBorder = isDark ? 'border-white/10' : 'border-zinc-900/12'
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600'
  const subtleText = isDark ? 'text-zinc-500' : 'text-zinc-500'
  const dockSurface = isDark
    ? 'bg-zinc-900/65 border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.65)]'
    : 'bg-white/70 border-zinc-900/15 shadow-[0_18px_40px_rgba(15,23,42,0.12)]'

  return (
    <div className={`min-h-screen ${pageBg} font-sans antialiased selection:bg-[#00f5c4] selection:text-[#07080b] overflow-x-hidden transition-colors duration-200`}>

      {/* =====================================================================
          MINIMAL STUDIO HEADER (No pills, no arrows, no pulsing indicators)
          ===================================================================== */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${isDark ? 'bg-[#07080b]/80 border-white/8' : 'bg-[#f4f5f7]/85 border-zinc-900/10'} border-b backdrop-blur-md`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center shrink-0">
            <img
              src={isDark ? '/bhasha-logo-white.png' : '/bhasha-logo-transparent.png'}
              alt="BHASHA"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </a>

          <nav className={`hidden md:flex items-center gap-8 text-[13px] font-medium ${mutedText}`}>
            <a className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`} href="#capabilities">Capabilities</a>
            <a className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`} href="#architecture">Architecture</a>
            <a className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`} href="#workflow">Workflow</a>
            <a className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`} href="#terminal">Terminal</a>
            <a className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`} href="/payment">Pricing</a>
            <a
              className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}
              href="https://github.com/KRISHNA-0425/BHASHA"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
              className={`p-2 rounded-full ${isDark ? 'text-zinc-400 hover:text-white hover:bg-white/5' : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-900/5'} transition-colors`}
            >
              {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => navigate(userData ? '/home' : '/login')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                isDark
                  ? 'bg-white text-zinc-950 hover:bg-zinc-200'
                  : 'bg-zinc-950 text-white hover:bg-zinc-800'
              }`}
            >
              {primaryCtaLabel}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className={`md:hidden p-1.5 ${mutedText}`}
            >
              {isMobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className={`md:hidden px-5 pt-3 pb-5 ${isDark ? 'bg-[#0b0d12] border-white/10' : 'bg-white border-zinc-900/10'} border-b flex flex-col gap-3 text-sm font-medium`}>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="#capabilities">Capabilities</a>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="#architecture">Architecture</a>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="#workflow">Workflow</a>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="#terminal">Terminal</a>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="/payment">Pricing</a>
            <a onClick={() => setIsMobileMenuOpen(false)} className="py-1.5" href="https://github.com/KRISHNA-0425/BHASHA" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        )}
      </header>

      {/* =====================================================================
          6-STEP HERO STAGE:
          1. Scale 1 bold typeface edge to edge
          2. Float the product dead center overlapping the headline for depth
          3. One directional key light and a grounded shadow
          4. Pin actual codebase specs to the corners with ~60% open space
          5. One frosted glass dock, zero clutter
          6. Motion reserved for one slow float and a metallic light sweep
          ===================================================================== */}
      <section className="relative min-h-[100svh] w-full pt-20 pb-10 px-5 sm:px-8 flex flex-col justify-between overflow-hidden">

        {/* Step 3: Single directional overhead key light (no multi-color neon blobs) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(58% 48% at 50% 24%, rgba(255, 255, 255, 0.085) 0%, rgba(255, 255, 255, 0.02) 48%, rgba(7, 8, 11, 0) 78%)'
              : 'radial-gradient(58% 48% at 50% 22%, rgba(255, 255, 255, 0.95) 0%, rgba(244, 245, 247, 0.2) 55%, rgba(244, 245, 247, 0) 80%)'
          }}
        />

        {/* Step 4: Top Corner Pinned Specs */}
        <div className="relative z-30 max-w-[1440px] w-full mx-auto flex items-start justify-between gap-4 pt-3">
          <div className="text-left">
            <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${subtleText}`}>Editor Core</p>
            <p className="font-mono text-xs sm:text-[13px] font-medium mt-0.5">Multi-Buffer Cloud Editor</p>
          </div>
          <div className="text-right">
            <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${subtleText}`}>Synthesis Engine</p>
            <p className="font-mono text-xs sm:text-[13px] font-medium mt-0.5">Autonomous Multi-File Diffs</p>
          </div>
        </div>

        {/* Centerpiece Stage: Edge-to-Edge Headline + Overlapping Floating IDE */}
        <div className="relative my-auto py-3 sm:py-5 w-full flex flex-col items-center justify-center">

          {/* Step 1: One Bold Typeface Scaled Edge-to-Edge */}
          <h1
            className={`relative z-10 w-full text-center font-display font-black uppercase tracking-[-0.055em] leading-[0.84] select-none whitespace-nowrap text-[clamp(4.4rem,21vw,21rem)] ${
              isDark ? 'text-white/[0.14]' : 'text-zinc-950/[0.11]'
            }`}
          >
            BHASHA
          </h1>

          {/* Step 2 + 6: Product Floated Dead Center Overlapping the Headline */}
          <div className="relative z-20 -mt-[14.5vw] sm:-mt-[13.5vw] lg:-mt-[12.5rem] w-full max-w-[680px] mx-auto px-1">
            <div className="anim-hero-float">
              <div
                className={`relative rounded-xl overflow-hidden border ${
                  isDark
                    ? 'bg-[#0e1118] border-white/15 border-t-white/30 shadow-[0_32px_70px_rgba(0,0,0,0.85)]'
                    : 'bg-[#11141c] border-zinc-900/20 border-t-white/40 shadow-[0_32px_70px_rgba(15,23,42,0.28)] text-zinc-100'
                }`}
              >
                {/* Step 6: Single Metallic Light Sweep */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden z-30"
                >
                  <div
                    className="anim-metallic-sweep w-1/3 h-[180%] -top-[40%]"
                    style={{
                      background:
                        'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.11) 50%, rgba(255,255,255,0) 100%)'
                    }}
                  />
                </div>

                {/* Top Key-Light Specular Chrome */}
                <div className="px-4 py-2.5 border-b border-white/10 bg-[#141822] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span className="text-zinc-200 font-medium truncate">
                    bhasha-cloud / {heroView === 'workspace' ? 'src/App.jsx' : heroView === 'terminal' ? 'cloud-shell' : 'live-preview'}
                  </span>
                  <span className="text-zinc-500 shrink-0">
                    {heroView === 'workspace' ? 'Multi-File AST' : heroView === 'terminal' ? 'Container Shell' : 'Live Output'}
                  </span>
                </div>

                {/* Interactive Floating Product Body */}
                <div className="min-h-[250px] sm:min-h-[285px] bg-[#0a0c11] text-zinc-200 font-mono text-xs flex flex-col justify-between">
                  {heroView === 'workspace' && (
                    <div className="grid grid-cols-12 flex-1">
                      {/* Compact File Explorer */}
                      <div className="hidden sm:block sm:col-span-4 border-r border-white/8 p-3.5 text-[11px] text-zinc-400 space-y-1.5">
                        <div className="text-zinc-500 uppercase tracking-wider text-[10px] mb-2">Workspace</div>
                        <div className="text-zinc-300">src/</div>
                        <div className="pl-3 text-[#00f5c4] font-medium">App.jsx</div>
                        <div className="pl-3">routes.js</div>
                        <div className="pl-3">store.js</div>
                        <div className="text-zinc-400 pt-1">package.json</div>
                      </div>

                      {/* Code Buffer + Agent Diff */}
                      <div className="col-span-12 sm:col-span-8 p-4 text-[11px] sm:text-xs leading-relaxed space-y-1 overflow-x-auto">
                        <div className="text-zinc-500">// Multi-file patch applied by autonomous agent</div>
                        <div><span className="text-zinc-400">import</span> {'{ WorkspaceRouter }'} <span className="text-zinc-400">from</span> <span className="text-[#00f5c4]">'./runtime/router'</span></div>
                        <div className="pt-1 text-zinc-400">export function WorkspaceShell() {'{'}</div>
                        <div className="pl-4 text-zinc-500 line-through">- return &lt;LegacyFrame /&gt;</div>
                        <div className="pl-4 text-[#00f5c4] bg-[#00f5c4]/10 px-1.5 py-0.5 rounded">+ return &lt;AutonomousIDE synced /&gt;</div>
                        <div className="text-zinc-400">{'}'}</div>
                      </div>
                    </div>
                  )}

                  {heroView === 'terminal' && (
                    <div className="p-4 sm:p-5 text-[11px] sm:text-xs leading-relaxed space-y-2">
                      <div className="text-zinc-500"># Container shell attached to workspace</div>
                      <div className="text-zinc-100">$ bhasha dev</div>
                      <div className="text-[#00f5c4]">Preview server ready in sandbox workspace</div>
                      <div className="text-zinc-400">$ git status</div>
                      <div className="text-zinc-300">On branch main — modified: src/App.jsx, src/routes.js</div>
                      <div className="text-zinc-100 pt-1">$ <span className="inline-block w-2 h-3.5 bg-[#00f5c4] align-middle" /></div>
                    </div>
                  )}

                  {heroView === 'preview' && (
                    <div className="p-4 sm:p-5 flex flex-col justify-between flex-1">
                      <div className="border border-white/10 rounded-lg p-4 bg-[#10131b] space-y-3">
                        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px]">
                          <span className="text-zinc-300">Preview Output</span>
                          <span className="text-[#00f5c4]">Connected</span>
                        </div>
                        <div className="text-sm font-sans font-semibold text-white">
                          AutonomousIDE Component Mounted
                        </div>
                        <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                          File tree edits, saved buffers, and shell output reflect side by side inside the browser workspace.
                        </p>
                      </div>
                      <div className="text-[11px] text-zinc-500 pt-3">
                        Source synced from src/App.jsx
                      </div>
                    </div>
                  )}

                  <div className="px-4 py-2 border-t border-white/8 bg-[#0c0e14] flex items-center justify-between text-[11px] text-zinc-500">
                    <span>UTF-8</span>
                    <span>Cloud Volume Synced</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Grounded Cast Shadow Directly Beneath Product */}
            <div
              aria-hidden="true"
              className="anim-hero-shadow w-[76%] h-6 mx-auto mt-4 rounded-[100%] blur-xl"
              style={{
                background: isDark
                  ? 'rgba(0, 0, 0, 0.92)'
                  : 'rgba(15, 23, 42, 0.36)'
              }}
            />
          </div>

          {/* Step 5: One Frosted Glass Dock. Zero Clutter. */}
          <div className="relative z-30 mt-4 flex justify-center w-full">
            <div className={`inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-2xl border backdrop-blur-xl ${dockSurface}`}>
              {[
                { key: 'workspace', label: 'Workspace' },
                { key: 'terminal', label: 'Terminal' },
                { key: 'preview', label: 'Preview' }
              ].map((item) => {
                const active = heroView === item.key
                return (
                  <button
                    key={item.key}
                    onClick={() => setHeroView(item.key)}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                      active
                        ? isDark
                          ? 'bg-white text-zinc-950'
                          : 'bg-zinc-950 text-white'
                        : isDark
                        ? 'text-zinc-300 hover:bg-white/8'
                        : 'text-zinc-700 hover:bg-zinc-900/6'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}

              <span className={`hidden sm:inline-block h-4 w-px mx-1 ${isDark ? 'bg-white/15' : 'bg-zinc-900/15'}`} />

              <button
                onClick={toggleTheme}
                aria-label="Toggle color theme"
                className={`p-2 rounded-xl transition-colors ${
                  isDark ? 'text-zinc-300 hover:bg-white/8' : 'text-zinc-700 hover:bg-zinc-900/6'
                }`}
              >
                {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => navigate(userData ? '/home' : '/login')}
                className="px-4 py-1.5 rounded-xl bg-[#00f5c4] hover:bg-[#00ddb0] text-zinc-950 text-xs font-semibold transition-colors"
              >
                {primaryCtaLabel}
              </button>
            </div>
          </div>
        </div>

        {/* Step 4: Bottom Corner Pinned Specs */}
        <div className="relative z-30 max-w-[1440px] w-full mx-auto flex items-end justify-between gap-4 pb-1">
          <div className="text-left">
            <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${subtleText}`}>Container Shell</p>
            <p className="font-mono text-xs sm:text-[13px] font-medium mt-0.5">Full-Duplex Sandbox PTY</p>
          </div>
          <p className={`hidden lg:block text-xs ${mutedText} text-center max-w-md`}>
            An AI-native cloud IDE built for editing code, running shells, and shipping projects from one browser workspace.
          </p>
          <div className="text-right">
            <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${subtleText}`}>Service Mesh</p>
            <p className="font-mono text-xs sm:text-[13px] font-medium mt-0.5">Gateway / Cache / Data Store</p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CAPABILITIES (Open editorial list with hairline rules)
          ===================================================================== */}
      <section className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-24 border-t ${surfaceBorder}`} id="capabilities">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
              Engineered for developers who ship.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className={`text-base sm:text-lg ${mutedText} max-w-2xl leading-relaxed`}>
              Write source code in the browser editor, invoke multi-file edits through the AI agent, inspect live output, and execute commands inside an isolated shell without switching environments.
            </p>
          </div>
        </div>

        <div className={`divide-y ${isDark ? 'divide-white/10 border-white/10' : 'divide-zinc-900/10 border-zinc-900/10'} border-y`}>
          {[
            {
              title: 'Autonomous Multi-File Code Synthesis',
              summary: 'Stop copying blocks out of a chat pane. The AI agent inspects your project tree, reads related modules, and writes coordinated updates directly across files.',
              runtime: 'Multi-Agent Synthesis'
            },
            {
              title: 'Zero-Config Browser Workspaces',
              summary: 'Create web and full-stack repositories immediately in your browser with code intelligence, persistent workspace trees, and cached session state.',
              runtime: 'Persistent Volumes'
            },
            {
              title: 'Unified Live Preview Workspace',
              summary: 'Keep code editing, directory management, and application rendering together inside one browser surface with immediate module updates.',
              runtime: 'Live App Renderer'
            },
            {
              title: 'Sandboxed Cloud Terminal',
              summary: 'Execute package installs, builds, and scripts inside an interactive container shell with automated secret redaction on environment keys.',
              runtime: 'Sandboxed PTY'
            }
          ].map((item) => (
            <div key={item.title} className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
              <h3 className="md:col-span-4 font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className={`md:col-span-6 text-sm sm:text-base ${mutedText} leading-relaxed`}>
                {item.summary}
              </p>
              <div className={`md:col-span-2 md:text-right font-mono text-xs ${subtleText}`}>
                {item.runtime}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================================
          ARCHITECTURE EXPLORER (Open split inspector — no 8-card grid)
          ===================================================================== */}
      <section className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-24 border-t ${surfaceBorder}`} id="architecture">
        <div className="max-w-2xl mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
            Microservice Architecture
          </h2>
          <p className={`mt-4 text-base ${mutedText} leading-relaxed`}>
            Seven decoupled services coordinated behind an edge API gateway. Inspect any service below to view its responsibility and transport contract.
          </p>
        </div>

        <div className={`grid grid-cols-1 lg:grid-cols-12 border-t ${surfaceBorder}`}>
          {/* Left Service Selector List */}
          <div className={`lg:col-span-5 divide-y ${isDark ? 'divide-white/8 border-white/10' : 'divide-zinc-900/10 border-zinc-900/10'} lg:border-r`}>
            {Object.entries(services).map(([key, svc]) => {
              const selected = key === activeServiceKey
              return (
                <button
                  key={key}
                  onClick={() => setActiveServiceKey(key)}
                  className={`w-full text-left py-4 px-2 sm:px-4 flex items-center justify-between gap-4 transition-colors ${
                    selected
                      ? isDark
                        ? 'bg-white/[0.04] text-white'
                        : 'bg-zinc-900/[0.04] text-zinc-950'
                      : `${mutedText} ${isDark ? 'hover:text-white' : 'hover:text-zinc-950'}`
                  }`}
                >
                  <div>
                    <div className="font-display font-semibold text-base">{svc.name}</div>
                    <div className={`text-xs mt-0.5 ${subtleText}`}>{svc.role}</div>
                  </div>
                  <span className={`font-mono text-[11px] shrink-0 ${selected ? 'text-[#00f5c4]' : subtleText}`}>
                    {svc.protocol}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Open Specification Readout */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className={`font-mono text-xs ${subtleText}`}>{activeService.flow}</div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                {activeService.name}
              </h3>
              <p className={`text-sm sm:text-base ${mutedText} leading-relaxed max-w-2xl`}>
                {activeService.desc}
              </p>
            </div>

            <pre className={`p-5 rounded-lg font-mono text-xs leading-relaxed overflow-x-auto border ${
              isDark
                ? 'bg-[#0b0d13] border-white/10 text-[#00f5c4]'
                : 'bg-zinc-950 border-zinc-900 text-[#00f5c4]'
            }`}>
              <code>{activeService.spec}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* =====================================================================
          WORKFLOW COMPARISON (Open columns — no boxed cards, no colored left borders)
          ===================================================================== */}
      <section className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-24 border-t ${surfaceBorder}`} id="workflow">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
              Conventional IDEs versus BHASHA
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.entries(comparisons).map(([key, item]) => {
              const active = comparisonKey === key
              return (
                <button
                  key={key}
                  onClick={() => setComparisonKey(key)}
                  className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? isDark
                        ? 'bg-white text-zinc-950 border-white'
                        : 'bg-zinc-950 text-white border-zinc-950'
                      : isDark
                      ? 'border-white/12 text-zinc-300 hover:border-white/30'
                      : 'border-zinc-900/15 text-zinc-700 hover:border-zinc-900/35'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-2 border-y ${surfaceBorder} divide-y md:divide-y-0 md:divide-x ${isDark ? 'divide-white/10' : 'divide-zinc-900/10'}`}>
          <div className="py-10 md:pr-10 space-y-3">
            <div className={`font-mono text-xs uppercase tracking-wider ${subtleText}`}>Conventional Workflow</div>
            <h3 className="font-display font-semibold text-2xl tracking-[-0.02em]">
              {comparisons[comparisonKey].conventionalTitle}
            </h3>
            <p className={`text-sm sm:text-base ${mutedText} leading-relaxed`}>
              {comparisons[comparisonKey].conventionalBody}
            </p>
          </div>

          <div className="py-10 md:pl-10 space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#00f5c4]">BHASHA Workflow</div>
            <h3 className="font-display font-semibold text-2xl tracking-[-0.02em]">
              {comparisons[comparisonKey].bhashaTitle}
            </h3>
            <p className={`text-sm sm:text-base ${mutedText} leading-relaxed`}>
              {comparisons[comparisonKey].bhashaBody}
            </p>
          </div>
        </div>

        <p className={`mt-6 text-sm ${mutedText}`}>
          {comparisons[comparisonKey].summary}
        </p>
      </section>

      {/* =====================================================================
          INTERACTIVE TERMINAL TRYOUT
          ===================================================================== */}
      <section className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-24 border-t ${surfaceBorder}`} id="terminal">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em]">
              Cloud Container Terminal
            </h2>
            <p className={`mt-3 text-sm sm:text-base ${mutedText} leading-relaxed`}>
              Run sample commands below to inspect how the integrated container shell reports service status and workspace state.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['bhasha status', 'ls', 'cat workspace.json', 'bhasha build'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => runReplCommand(cmd)}
                className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors ${
                  isDark
                    ? 'border-white/12 text-zinc-300 hover:border-white/30'
                    : 'border-zinc-900/15 text-zinc-700 hover:border-zinc-900/40'
                }`}
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-[#0a0c11] border border-white/12 text-zinc-200">
          <div className="px-4 py-2.5 bg-[#121620] border-b border-white/10 flex items-center justify-between font-mono text-xs text-zinc-400">
            <span>bhasha-pty-session</span>
            <span>isolated container shell</span>
          </div>

          <div
            ref={terminalEndRef}
            className="p-5 font-mono text-xs leading-relaxed max-h-72 overflow-y-auto space-y-2"
          >
            {replHistory.map((item, idx) => (
              <div key={idx}>
                {item.type === 'comment' && <p className="text-zinc-500">{item.text}</p>}
                {item.type === 'cmd' && <p className="text-[#00f5c4] font-semibold mt-2">{item.text}</p>}
                {item.type === 'out' && <pre className="text-zinc-300 whitespace-pre-wrap pl-2 font-mono text-xs">{item.text}</pre>}
              </div>
            ))}
          </div>

          <form onSubmit={handleReplSubmit} className="px-4 py-3 bg-[#0d1017] border-t border-white/10 flex items-center gap-3">
            <span className="text-[#00f5c4] font-mono font-bold">$</span>
            <input
              type="text"
              value={replInput}
              onChange={(e) => setReplInput(e.target.value)}
              placeholder="Type a command such as help, bhasha status, or clear"
              className="flex-1 min-w-0 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-zinc-600"
            />
            <button
              type="submit"
              className="px-3.5 py-1.5 rounded-md bg-white/10 hover:bg-[#00f5c4] text-zinc-100 hover:text-zinc-950 font-mono text-xs font-semibold transition-colors shrink-0"
            >
              Run
            </button>
          </form>
        </div>
      </section>

      {/* =====================================================================
          CLOSING ACTION & FOOTER
          ===================================================================== */}
      <section className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 py-24 border-t ${surfaceBorder}`}>
        <div className="max-w-2xl space-y-6">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[1.05]">
            Open your workspace directly in the browser.
          </h2>
          <p className={`text-sm sm:text-base ${mutedText} leading-relaxed`}>
            Sign in with GitHub or email to launch the browser editor, autonomous multi-file assistance, and a container shell in one session.
          </p>

          <form onSubmit={handleCtaSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md pt-2">
            <input
              type="email"
              value={ctaEmail}
              onChange={(e) => setCtaEmail(e.target.value)}
              placeholder="you@domain.com"
              className={`flex-1 min-w-0 px-4 py-2.5 rounded-lg border font-mono text-xs outline-none transition-colors ${
                isDark
                  ? 'bg-[#0b0d13] border-white/12 text-white placeholder:text-zinc-600 focus:border-[#00f5c4]'
                  : 'bg-white border-zinc-900/15 text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950'
              }`}
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-[#00f5c4] hover:bg-[#00ddb0] text-zinc-950 text-xs font-semibold tracking-wide transition-colors shrink-0"
            >
              {primaryCtaLabel}
            </button>
          </form>
        </div>
      </section>

      <footer className={`w-full border-t ${surfaceBorder}`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={isDark ? '/bhasha-logo-white.png' : '/bhasha-logo-transparent.png'}
              alt="BHASHA"
              className="h-5 w-auto object-contain"
            />
            <span className={`font-mono text-xs ${subtleText}`}>
              AI-Native Cloud Workspace
            </span>
          </div>

          <div className={`flex flex-wrap items-center gap-6 text-xs font-medium ${mutedText}`}>
            <a href="#capabilities" className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}>Capabilities</a>
            <a href="#architecture" className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}>Architecture</a>
            <a href="/payment" className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}>Pricing</a>
            <a href="/privacy" className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}>Privacy</a>
            <a href="https://github.com/KRISHNA-0425/BHASHA" target="_blank" rel="noreferrer" className={`${isDark ? 'hover:text-white' : 'hover:text-zinc-950'} transition-colors`}>GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing

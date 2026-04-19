/* ════════════════════════════════════════════════════════════════
   961SANDBOX LEBANON — VISUAL SYSTEM v2.0
   NCEI × ALKHAWARIZMI / 961AI Network
   Palette: sovereign black · deep institutional blue · Levantine copper
   ════════════════════════════════════════════════════════════════ */

:root {
  /* Core surfaces — black-first per UI/UX directive */
  --bg-void:          #050812;
  --bg-abyss:         #070b1a;
  --bg-surface:       #0c1224;
  --bg-elevated:      #121a31;
  --bg-line:          rgba(255, 255, 255, 0.06);
  --bg-line-strong:   rgba(255, 255, 255, 0.14);

  /* NCEI Deep Blue — institutional, cedar-sky */
  --blue-50:          #e6ebf7;
  --blue-300:         #6d87c9;
  --blue-500:         #2d4a9e;
  --blue-600:         #1f3782;
  --blue-700:         #152860;
  --blue-900:         #0a1640;

  /* Copper / Red — Levantine accent, sparingly used for regulatory emphasis */
  --copper-300:       #e8a37a;
  --copper-500:       #c97042;
  --copper-600:       #b85d2e;
  --copper-700:       #8f4520;
  --copper-glow:      rgba(201, 112, 66, 0.45);

  /* Ink — text hierarchy */
  --ink-100:          #f4f6fb;
  --ink-200:          #d8dde9;
  --ink-300:          #a7b0c6;
  --ink-400:          #7a8398;
  --ink-500:          #545c72;

  /* Regulatory signals */
  --status-ok:        #4ade80;
  --status-warn:      #fbbf24;
  --status-alert:     #f87171;
  --status-hitl:      var(--copper-500);

  /* Typography */
  --font-display:     "Cormorant Garamond", "Times New Roman", serif;
  --font-body:        "Manrope", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono:        "JetBrains Mono", "SF Mono", Menlo, monospace;

  /* Motion */
  --ease-out:         cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out:      cubic-bezier(0.65, 0, 0.35, 1);

  /* Shadows — institutional depth */
  --shadow-card:      0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 40px -20px rgba(0,0,0,0.8);
  --shadow-copper:    0 0 0 1px var(--copper-500), 0 8px 24px -8px var(--copper-glow);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; }

body {
  background: var(--bg-void);
  color: var(--ink-200);
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.6;
  font-weight: 400;
  letter-spacing: -0.005em;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  min-height: 100vh;
  overflow-x: hidden;

  /* Atmospheric background — subtle blue + copper horizon, not a cliche gradient */
  background-image:
    radial-gradient(ellipse 80% 50% at 20% -10%, rgba(31, 55, 130, 0.22), transparent 60%),
    radial-gradient(ellipse 60% 40% at 95% 100%, rgba(201, 112, 66, 0.10), transparent 65%),
    linear-gradient(180deg, #050812 0%, #03050c 100%);
  background-attachment: fixed;
}

/* Subtle grain overlay — institutional paper feel */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

#root { position: relative; z-index: 2; }

/* ─── Typography ─── */

h1, h2, h3, h4, h5 {
  font-family: var(--font-display);
  color: var(--ink-100);
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 1.15;
}

h1 { font-size: clamp(2.4rem, 5vw, 4.2rem); font-weight: 500; }
h2 { font-size: clamp(1.8rem, 3.5vw, 2.8rem); }
h3 { font-size: 1.4rem; }

p { color: var(--ink-300); max-width: 68ch; }

/* Links — white per UI/UX directive, with copper reveal on hover */
a {
  color: var(--ink-100);
  text-decoration: none;
  transition: color 180ms var(--ease-out);
  position: relative;
}
a:hover { color: var(--copper-300); }

/* Monospaced regulatory tags */
.mono {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* ─── Utility classes ─── */

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2.5rem);
}

.kicker {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--copper-500);
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}
.kicker::before {
  content: '';
  width: 28px;
  height: 1px;
  background: var(--copper-500);
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--ink-400);
}

/* Badges */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--bg-line-strong);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-300);
  background: rgba(255,255,255,0.02);
}
.badge--copper { border-color: var(--copper-600); color: var(--copper-300); background: rgba(201,112,66,0.06); }
.badge--blue   { border-color: var(--blue-500);   color: var(--blue-300);   background: rgba(45,74,158,0.08); }
.badge--ok     { border-color: rgba(74,222,128,0.4); color: var(--status-ok); }
.badge--warn   { border-color: rgba(251,191,36,0.4); color: var(--status-warn); }

.dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: currentColor;
  animation: pulse 2.4s var(--ease-in-out) infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.3; }
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 1.4rem;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.9rem;
  letter-spacing: 0.01em;
  border: 1px solid var(--bg-line-strong);
  background: transparent;
  color: var(--ink-100);
  cursor: pointer;
  transition: all 220ms var(--ease-out);
  border-radius: 2px;
  text-decoration: none;
}
.btn:hover {
  border-color: var(--copper-500);
  color: var(--copper-300);
  transform: translateY(-1px);
}
.btn--primary {
  background: var(--copper-600);
  border-color: var(--copper-600);
  color: #fff;
}
.btn--primary:hover {
  background: var(--copper-700);
  border-color: var(--copper-700);
  color: #fff;
  box-shadow: var(--shadow-copper);
}
.btn--blue {
  background: var(--blue-600);
  border-color: var(--blue-500);
  color: #fff;
}
.btn--blue:hover {
  background: var(--blue-700);
  color: #fff;
}

/* Cards */
.card {
  background: var(--bg-surface);
  border: 1px solid var(--bg-line);
  padding: 1.75rem;
  transition: all 260ms var(--ease-out);
  position: relative;
  overflow: hidden;
}
.card:hover {
  border-color: var(--bg-line-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}
.card--copper-bar::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 3px; height: 100%;
  background: linear-gradient(180deg, var(--copper-500), transparent);
}
.card--blue-bar::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 3px; height: 100%;
  background: linear-gradient(180deg, var(--blue-500), transparent);
}

/* Form elements */
input, textarea, select {
  width: 100%;
  background: var(--bg-abyss);
  border: 1px solid var(--bg-line-strong);
  color: var(--ink-100);
  padding: 0.75rem 0.9rem;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  border-radius: 2px;
  transition: border-color 180ms var(--ease-out);
}
input:focus, textarea:focus, select:focus {
  outline: none;
  border-color: var(--copper-500);
}
label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-400);
  margin-bottom: 0.5rem;
}

/* Data strip — BDL regulatory ticker */
.ticker {
  display: flex;
  gap: 2.5rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  color: var(--ink-400);
  text-transform: uppercase;
  white-space: nowrap;
}
.ticker strong { color: var(--copper-300); font-weight: 500; }

/* Divider */
.hr-thin {
  height: 1px;
  border: none;
  background: var(--bg-line);
  margin: 3rem 0;
}

/* Regulatory cedar motif — decorative SVG accent (used as background ornament) */
.cedar-mark {
  position: absolute;
  opacity: 0.05;
  pointer-events: none;
}

/* Entrance animations */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-up { animation: fadeUp 800ms var(--ease-out) both; }
.fade-up-1 { animation-delay: 80ms; }
.fade-up-2 { animation-delay: 160ms; }
.fade-up-3 { animation-delay: 240ms; }
.fade-up-4 { animation-delay: 320ms; }
.fade-up-5 { animation-delay: 400ms; }

/* Scrollbar */
::-webkit-scrollbar { width: 10px; height: 10px; }
::-webkit-scrollbar-track { background: var(--bg-void); }
::-webkit-scrollbar-thumb {
  background: var(--bg-elevated);
  border-radius: 0;
}
::-webkit-scrollbar-thumb:hover { background: var(--copper-700); }

/* Selection */
::selection { background: var(--copper-500); color: #fff; }

/* Responsive */
@media (max-width: 768px) {
  body { font-size: 14px; }
  .ticker { gap: 1.5rem; }
}

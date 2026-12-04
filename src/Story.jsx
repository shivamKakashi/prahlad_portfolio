// Layout 2: one long scroll story. A framed 3D canyon, a tangle that straightens out,
// my approach with small demos, a pinned run through my work, projects on a sideways
// track, the short version of my CV, and a closing call to action.
import { useEffect, useId, useRef, useState } from 'react';
import { certifications, education, experience, featured, profile, projects, skillGroups } from './data.js';
import { Arrow, Footer, GitHubIcon, Header, Reveal } from './shared.jsx';
import { useInView, useScene, useScrollProgress } from './hooks.js';
import './story.css';

const nav = [
  ['Why me', 'why'],
  ['Work', 'work'],
  ['Projects', 'open'],
  ['Good to know', 'know'],
];

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (t) => t * t * (3 - 2 * t);
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: a framed canyon ---------- */

function Hero({ theme }) {
  const canvas = useRef(null);
  useScene(canvas, theme.deepScene, 'canyon');
  return (
    <section className="s-hero frame" id="top">
      <canvas ref={canvas} className="s-hero-canvas" aria-hidden="true" />
      <svg className="s-hero-dome" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {[300, 400, 520, 660].map((r) => (
          <circle key={r} cx="500" cy="600" r={r} />
        ))}
      </svg>
      <div className="s-hero-shade" aria-hidden="true" />
      <div className="s-hero-copy">
        <p className="s-hero-kicker fade">
          {profile.name} · {profile.role} · {profile.location}
        </p>
        <Reveal as="h1" className="s-hero-title" lines={['Building web apps', <>that <em>just work.</em></>]} />
      </div>
      <a className="s-hero-scroll fade" href="#why">
        Scroll <i />
      </a>
    </section>
  );
}

/* ---------- Why: a tangle that straightens into one line ---------- */

const knots = [
  ['Prop drilling', 15, 20, -8],
  ['N+1 queries', 35, 12, 3],
  ['CORS error', 57, 22, -4],
  ['Merge conflict', 78, 14, 6],
  ['Flaky tests', 88, 33, -9],
  ['401 Unauthorized', 10, 42, -6],
  ['Works on my machine', 16, 72, 5],
  ['Race condition', 34, 84, -5],
  ['Stale state', 54, 74, 7],
  ['Missing index', 74, 85, -3],
  ['undefined is not a function', 84, 66, 4],
  ['Env vars?', 92, 50, 8],
];

// Each wave is a jagged line across the panel; flattening them all gives one straight line.
const waves = Array.from({ length: 13 }, (_, i) => ({
  amp: 90 + ((i * 53) % 170),
  f1: 0.004 + (i % 5) * 0.0014,
  f2: 0.011 + (i % 3) * 0.0031,
  ph: i * 1.73,
}));

function Tangle() {
  const paths = useRef([]);
  const draw = (k) => {
    const a = 1 - smooth(k);
    waves.forEach((w, i) => {
      let d = '';
      for (let x = 0; x <= 1200; x += 40) {
        const y = 300 + a * w.amp * (0.7 * Math.sin(x * w.f1 + w.ph) + 0.3 * Math.sin(x * w.f2 + w.ph * 1.3));
        d += `${x ? 'L' : 'M'}${x} ${y.toFixed(1)}`;
      }
      paths.current[i]?.setAttribute('d', d);
    });
  };
  const ref = useScrollProgress((p, el) => {
    const k = clamp01((p - 0.1) / 0.55);
    el.style.setProperty('--k', k.toFixed(3));
    el.classList.toggle('straight', k > 0.7);
    draw(k);
  });

  return (
    <section id="why" className="s-tangle" ref={ref}>
      <div className="s-tangle-sticky">
        <div className="s-tangle-card">
          <svg className="s-waves" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true">
            {waves.map((_, i) => (
              <path key={i} ref={(el) => void (paths.current[i] = el)} />
            ))}
          </svg>
          <ul className="s-knots" aria-hidden="true">
            {knots.map(([t, x, y, r], i) => (
              <li key={t} style={{ '--x': x, '--y': y, '--r': `${r}deg`, '--i': i }}>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <h2 className="s-tangle-a">Software got complicated.</h2>
          <div className="s-tangle-b">
            <h2>Yours doesn't have to be.</h2>
            <nav className="s-tangle-links">
              <a href="#approach">How I work</a>
              <a href="#work">What I've built</a>
              <a href="#know">Where I've learned</a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Approach: three ideas, each with a small demo ---------- */

function ShortWay() {
  const [straight, setStraight] = useState(false);
  const target = useRef(0);
  const box = useRef(null);
  const line = useRef(null);
  const dot = useRef(null);
  const end = useRef(null);
  const xs = [24, 74, 124, 174, 224, 274];
  const zig = [24, 98, 24, 98, 24, 98];

  useEffect(() => {
    target.current = straight ? 1 : 0;
    if (reduceMotion()) {
      // No animation loop with reduced motion: jump to the end state.
      line.current?.setAttribute('points', xs.map((x, i) => `${x},${straight ? 61 : zig[i]}`).join(' '));
    }
  }, [straight]);

  useEffect(() => {
    let m = 0;
    let s = 0;
    let raf = 0;
    let last = performance.now();
    let visible = false;
    const draw = (dt) => {
      m += (target.current - m) * Math.min(1, dt * 5);
      const pts = xs.map((x, i) => [x, zig[i] + (61 - zig[i]) * m]);
      line.current?.setAttribute('points', pts.map((p) => p.join(',')).join(' '));
      end.current?.setAttribute('cx', `${pts[5][0]}`);
      end.current?.setAttribute('cy', `${pts[5][1]}`);
      // A dot travels along the line; the straight line gets it there faster.
      const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
      const total = lens.reduce((a, b) => a + b, 0);
      s = (s + (dt * 110) / total) % 1;
      let at = s * total;
      let i = 0;
      while (i < lens.length - 1 && at > lens[i]) at -= lens[i++];
      const t = at / lens[i];
      dot.current?.setAttribute('cx', `${pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t}`);
      dot.current?.setAttribute('cy', `${pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t}`);
    };
    const frame = (now) => {
      draw(Math.min(0.05, (now - last) / 1000));
      last = now;
      if (visible) raf = requestAnimationFrame(frame);
    };
    draw(0);
    if (reduceMotion()) return;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(box.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="s-demo" ref={box}>
      <svg viewBox="0 0 300 122" aria-hidden="true">
        <polyline ref={line} className="s-zig" />
        <circle ref={end} className="s-ring" r="7" />
        <circle ref={dot} className="s-dot" r="6" />
      </svg>
      <button className="s-chipbtn" onClick={() => setStraight(!straight)} aria-pressed={straight}>
        {straight ? 'Take the long way' : 'Take the short way'}
      </button>
    </div>
  );
}

// Six triangles that come together into a hexagon.
const shards = Array.from({ length: 6 }, (_, i) => {
  const v = (k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return `${(150 + 46 * Math.cos(a)).toFixed(1)},${(61 + 46 * Math.sin(a)).toFixed(1)}`;
  };
  const scatter = [
    [-92, -26, -50],
    [74, -30, 70],
    [96, 22, -110],
    [36, 40, 160],
    [-70, 36, 130],
    [-112, 8, -170],
  ][i];
  return { points: `150,61 ${v(i)} ${v(i + 1)}`, tx: scatter[0], ty: scatter[1], tr: scatter[2] };
});

function Assemble() {
  const [together, setTogether] = useState(false);
  return (
    <div className={`s-demo ${together ? 'together' : ''}`}>
      <svg viewBox="0 0 300 122" aria-hidden="true">
        {shards.map((s, i) => (
          <polygon
            key={i}
            className={`s-shard f-${['deep', 'deep2', 'acc', 'deep', 'deep2', 'acc'][i]}`}
            points={s.points}
            style={{ '--tx': `${s.tx}px`, '--ty': `${s.ty}px`, '--tr': `${s.tr}deg` }}
          />
        ))}
      </svg>
      <button className="s-chipbtn" onClick={() => setTogether(!together)} aria-pressed={together}>
        {together ? 'Pull it apart' : 'Bring it together'}
      </button>
    </div>
  );
}

function Split() {
  const [v, setV] = useState(70);
  return (
    <div className="s-demo">
      <div className="s-split">
        <div className="a" style={{ flexGrow: v }}>
          <strong>{v}%</strong>
          <span>New features</span>
        </div>
        <div className="b" style={{ flexGrow: 100 - v }}>
          <strong>{100 - v}%</strong>
          <span>Clean-up</span>
        </div>
      </div>
      <label className="s-range">
        <span>Sample sprint split</span>
        <input type="range" min={20} max={85} value={v} onChange={(e) => setV(Number(e.target.value))} />
      </label>
    </div>
  );
}

function Approach() {
  const rows = [
    {
      title: 'Fewer moving parts',
      body: 'The simplest design that does the job is usually the one that ships, and the one that is easiest to change later.',
      demo: <ShortWay />,
    },
    {
      title: 'One clear model',
      body: 'The MongoDB schema, the REST API and the React UI agree on the same shapes, so bugs have fewer places to hide.',
      demo: <Assemble />,
    },
    {
      title: 'Room to change your mind',
      body: 'Plans shift, and that is normal. Code that is split well bends with them instead of making you start over.',
      demo: <Split />,
    },
  ];
  return (
    <section className="s-approach" id="approach">
      <div className="s-approach-head">
        <p className="s-eyebrow fade">My approach</p>
        <Reveal className="display s-display" lines={['Less friction.', <>More <em>shipped.</em></>]} />
      </div>
      <div className="s-rows">
        {rows.map((r) => (
          <div className="s-row fade" key={r.title}>
            <div>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
            {r.demo}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Work: a pinned panel whose screen changes as you scroll ---------- */

function Words({ text, from = 0 }) {
  return text.split(' ').map((w, i) => (
    <span className="s-word" key={i} style={{ '--w': from + i }}>
      {w}{' '}
    </span>
  ));
}

// Smart Municipal Complaint System: a complaint being classified.
function ComplaintScreen() {
  return (
    <>
      <div className="s-file">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5c0 3.4 4.5 8.5 4.5 8.5s4.5-5.1 4.5-8.5A4.5 4.5 0 0 0 8 1.5z M8 4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        Gomti Nagar, Lucknow · 26.85° N, 80.99° E
        <span className="s-file-meta">
          <i className="live" /> photo attached
        </span>
      </div>
      <p className="s-msg user">Streetlight outside the park has been broken for a week and the road is dark at night.</p>
      <div className="s-msg bot">
        <Words text="Classified as Electrical · Street lighting. Sent to the zone electrical team." />
        <span className="s-sources">
          <b>Confidence 0.94</b>
          <b>Priority: High</b>
        </span>
      </div>
      <div className="s-input">
        Track complaint #MC-1042… <span>→</span>
      </div>
    </>
  );
}

// Inventory & Billing: an invoice with tax.
function BillScreen() {
  const items = [
    ['Basmati rice · 5 kg', '2', '₹1,180.00'],
    ['Sunflower oil · 1 L', '3', '₹495.00'],
    ['Toor dal · 1 kg', '2', '₹310.00'],
  ];
  return (
    <>
      <div className="s-rule-head">
        <strong>Invoice INV-2207</strong>
        <span className="s-role">Cashier · can bill</span>
      </div>
      <ul className="s-txns">
        {items.map(([name, qty, amt], i) => (
          <li key={name} style={{ '--w': i }}>
            <span>{name}</span>
            <span>× {qty}</span>
            <span>{amt}</span>
          </li>
        ))}
      </ul>
      <div className="s-formula">
        {['Subtotal', '+', 'GST 5%', '−', 'Discount'].map((t, i) => (
          <span key={i} className={i % 2 ? 'op' : 'tok'} style={{ '--w': i }}>
            {t}
          </span>
        ))}
      </div>
      <p className="s-result">= ₹2,034.25</p>
    </>
  );
}

// Taskify: a small task board.
function TaskScreen() {
  const tasks = [
    ['UI', 'Design login screen', 'Priya · due Fri', 'Done'],
    ['API', 'Add /tasks pagination', 'Aman · due Mon', 'Doing'],
    ['DB', 'Index tasks by user', 'You · due Tue', 'To do'],
  ];
  return (
    <>
      <div className="s-search">
        <span>Sprint 4 · Taskify</span>
        <span>3 of 8 done</span>
        <b>+ Task</b>
      </div>
      <div className="s-filters">
        {['All', 'Mine', 'This week', 'High priority'].map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
      <ul className="s-jobs">
        {tasks.map(([logo, title, where, status], i) => (
          <li key={title} style={{ '--w': i }}>
            <span className="s-logo">{logo}</span>
            <span className="s-job">
              <strong>{title}</strong>
              <span>{where}</span>
            </span>
            <span className="s-job-stack">MERN</span>
            <span className={`s-status s-status--${status.toLowerCase().replace(' ', '')}`}>{status}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const screens = [
  { url: 'complaints.local/new', view: <ComplaintScreen /> },
  { url: 'inventory.local/billing', view: <BillScreen /> },
  { url: 'taskify.local/board', view: <TaskScreen /> },
];

function WorkTrack() {
  const [step, setStep] = useState(0);
  const n = screens.length;
  const ref = useScrollProgress((p) => setStep(Math.min(n - 1, Math.floor(p * n))));
  const hex = (r) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i;
      return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');

  return (
    <section id="work" className="s-work" ref={ref}>
      <div className="s-work-sticky">
        <div className="s-work-card">
          <svg className="s-hex" viewBox="-600 -340 1200 680" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g>
              {[200, 300, 420, 560].map((r) => (
                <polygon key={r} points={hex(r)} />
              ))}
            </g>
          </svg>
          <Reveal className="display display--light s-work-title" lines={['The work,', <>up <em>close.</em></>]} />

          <div className="s-stage">
            <div className="s-device" aria-hidden="true">
              <div className="s-device-bar">
                <i />
                <i />
                <i />
                <span className="s-url">{screens[step].url}</span>
              </div>
              <div className="s-screens">
                {screens.map((s, i) => (
                  <div key={s.url} className={`s-screen ${i === step ? 'on' : ''}`}>
                    {s.view}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {featured.map((p, i) => (
            <div key={p.title} className={`s-caption ${i % 2 ? 'left' : 'right'} ${i === step ? 'on' : ''}`} aria-hidden={i !== step}>
              <p className="s-caption-note">{p.tag}</p>
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
              <ul>
                {p.stack.slice(0, 4).map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}

          <div className="s-work-foot">
            <span>Personal projects. Screens are illustrative.</span>
            <span className="s-steps">
              {screens.map((s, i) => (
                <i key={s.url} className={i === step ? 'on' : ''} />
              ))}
              <b>
                0{step + 1} / 0{n}
              </b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects: illustrated cards on a sideways track ---------- */

/** A hexagonal column seen from slightly above. */
function Prism({ x, y, w, h }) {
  const rx = w / 2;
  const ry = w / 4;
  return (
    <g>
      <polygon className="f-side" points={`${x - rx},${y} ${x - rx},${y + h} ${x - rx / 2},${y + ry + h} ${x + rx / 2},${y + ry + h} ${x + rx},${y + h} ${x + rx},${y}`} />
      <polygon className="f-side2" points={`${x},${y + ry} ${x},${y + ry + h} ${x + rx / 2},${y + ry + h} ${x + rx},${y + h} ${x + rx},${y}`} />
      <polygon className="f-top" points={`${x - rx},${y} ${x - rx / 2},${y - ry} ${x + rx / 2},${y - ry} ${x + rx},${y} ${x + rx / 2},${y + ry} ${x - rx / 2},${y + ry}`} />
    </g>
  );
}

const columnsLeft = [
  [18, 196, 34, 70],
  [46, 214, 34, 50],
  [12, 232, 34, 40],
  [74, 232, 30, 40],
];
const columnsRight = [
  [382, 190, 34, 80],
  [352, 210, 34, 60],
  [388, 228, 34, 40],
  [324, 232, 30, 40],
];

const motifs = {
  // A trail with milestone flags.
  trail: (
    <g>
      <path className="s-trail" d="M200 262 C150 236 262 218 206 192 S160 158 230 140 S300 118 268 100" />
      {[
        [206, 192],
        [230, 140],
        [268, 100],
      ].map(([x, y], i) => (
        <g key={i} className="s-float" style={{ '--d': `${i * -1.4}s` }}>
          <line className="s-pole" x1={x} y1={y} x2={x} y2={y - 30} />
          <polygon className={i === 2 ? 'f-acc' : 'f-deep'} points={`${x},${y - 30} ${x + 20},${y - 24} ${x},${y - 18}`} />
        </g>
      ))}
    </g>
  ),
  // A bill with line items and a rupee coin.
  bill: (
    <g>
      <g className="s-float">
        <rect className="f-card" x="150" y="60" width="96" height="124" rx="6" transform="rotate(-6 198 122)" />
        <g transform="rotate(-6 198 122)">
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} className="f-h2" x="162" y={80 + i * 16} width={i === 3 ? 40 : 66} height="5" rx="2.5" />
          ))}
          <rect className="f-deep" x="162" y="152" width="72" height="14" rx="4" />
        </g>
      </g>
      <g className="s-float" style={{ '--d': '-2s' }}>
        <circle className="f-acc" cx="262" cy="92" r="26" />
        <text className="f-deep s-glyph" x="262" y="101" textAnchor="middle">₹</text>
      </g>
    </g>
  ),
  // A floating chart card.
  dash: (
    <g className="s-float">
      <rect className="f-card" x="120" y="62" width="168" height="112" rx="10" transform="rotate(-5 204 118)" />
      <g transform="rotate(-5 204 118)">
        {[34, 52, 40, 66, 58, 80].map((h, i) => (
          <rect key={i} className={i === 5 ? 'f-acc' : i % 2 ? 'f-deep2' : 'f-deep3'} x={136 + i * 18} y={158 - h} width="11" height={h} rx="2" />
        ))}
        <circle className="f-deep" cx="262" cy="86" r="12" />
        <path className="f-acc" d="M262 86 L262 74 A12 12 0 0 1 273 90 Z" />
      </g>
    </g>
  ),
  // Speech bubbles.
  chat: (
    <g>
      <g className="s-float">
        <path className="f-deep" d="M128 70 h96 a14 14 0 0 1 14 14 v28 a14 14 0 0 1 -14 14 h-62 l-18 16 v-16 h-16 a14 14 0 0 1 -14 -14 v-28 a14 14 0 0 1 14 -14z" />
        {[0, 1, 2].map((i) => (
          <circle key={i} className="f-paper" cx={160 + i * 16} cy="98" r="4.5" />
        ))}
      </g>
      <g className="s-float" style={{ '--d': '-2.5s' }}>
        <path className="f-card" d="M196 120 h78 a12 12 0 0 1 12 12 v24 a12 12 0 0 1 -12 12 h-6 v14 l-16 -14 h-56 a12 12 0 0 1 -12 -12 v-24 a12 12 0 0 1 12 -12z" />
        <rect className="f-h2" x="198" y="134" width="64" height="5" rx="2.5" />
        <rect className="f-acc" x="198" y="148" width="40" height="5" rx="2.5" />
      </g>
    </g>
  ),
  // Map pins on a dotted route.
  pins: (
    <g>
      <path className="s-route" d="M132 168 C170 120 230 190 278 120" />
      {[
        [132, 168, 'f-deep'],
        [278, 120, 'f-acc'],
        [204, 150, 'f-deep2'],
      ].map(([x, y, c], i) => (
        <g key={i} className="s-float" style={{ '--d': `${i * -1.2}s` }}>
          <path className={c} d={`M${x} ${y} c-6 -12 -16 -20 -16 -32 a16 16 0 0 1 32 0 c0 12 -10 20 -16 32z`} />
          <circle className="f-paper" cx={x} cy={y - 32} r="6" />
        </g>
      ))}
    </g>
  ),
  // A stack of member cards.
  cards: (
    <g className="s-float">
      {[
        [-12, 150, 74],
        [6, 176, 70],
      ].map(([r, x, y], i) => (
        <g key={i} transform={`rotate(${r} ${x + 34} ${y + 44})`}>
          <rect className="f-card" x={x} y={y} width="68" height="84" rx="6" />
          <circle className={i ? 'f-acc' : 'f-deep3'} cx={x + 34} cy={y + 30} r="14" />
          <rect className="f-h2" x={x + 14} y={y + 54} width="40" height="5" rx="2.5" />
          <rect className="f-h1" x={x + 20} y={y + 64} width="28" height="5" rx="2.5" />
        </g>
      ))}
    </g>
  ),
};

function Art({ kind }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 400 260" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="st-a" />
          <stop offset="1" className="st-b" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill={`url(#${id})`} />
      <circle className="f-glow" cx="296" cy="64" r="44" />
      <polygon className="f-h1" points="0,170 56,128 112,160 178,108 250,152 322,112 400,146 400,260 0,260" />
      <polygon className="f-h2" points="0,206 74,170 146,198 226,166 306,198 400,176 400,260 0,260" />
      {motifs[kind] || motifs.dash}
      {columnsLeft.map(([x, y, w, h], i) => (
        <Prism key={`l${i}`} x={x} y={y} w={w} h={h} />
      ))}
      {columnsRight.map(([x, y, w, h], i) => (
        <Prism key={`r${i}`} x={x} y={y} w={w} h={h} />
      ))}
    </svg>
  );
}

function OpenTrack() {
  const row = useRef(null);
  const [active, setActive] = useState(0);
  const n = projects.length;
  const ref = useScrollProgress((p, el) => {
    const r = row.current;
    if (!r) return;
    const max = Math.max(0, r.scrollWidth - el.clientWidth);
    r.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
    setActive(Math.min(n - 1, Math.round(p * (n - 1))));
  });

  return (
    <section id="open" className="s-open" ref={ref}>
      <div className="s-open-sticky">
        <div className="s-open-head">
          <Reveal className="display s-display" lines={[<>Built in <em>the open.</em></>]} />
          <a className="pill pill--line fade" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> @{profile.githubHandle}
          </a>
        </div>
        <div className="s-open-row" ref={row}>
          {projects.map((p, i) => (
            <article key={p.title} className={`s-card ${i <= active ? 'on' : ''}`}>
              <a className="s-card-art" href={p.live || p.code} target="_blank" rel="noreferrer" aria-label={`${p.title}`}>
                <Art kind={p.art} />
              </a>
              <div className="s-rail">
                <i />
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="s-card-links">
                <a href={p.code} target="_blank" rel="noreferrer">
                  Code <Arrow />
                </a>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live demo <Arrow />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Good to know ---------- */

function Know() {
  return (
    <section id="know" className="s-know">
      <div className="s-know-head">
        <p className="s-eyebrow fade">Good to know</p>
        <Reveal className="display s-display" lines={[<>The short <em>version.</em></>]} />
      </div>
      <div className="s-know-grid">
        <div className="fade">
          <h3 className="s-know-label">Experience & education</h3>
          <ol className="s-timeline">
            {experience.map((j) => (
              <li key={j.company}>
                <span className="s-when">{j.period}</span>
                <strong>{j.role}</strong>
                <span className="s-where">{j.company}</span>
                <p>{j.summary}</p>
              </li>
            ))}
            {education.map((e) => (
              <li key={e.detail}>
                <span className="s-when">{e.period}</span>
                <strong>{e.detail}</strong>
                <span className="s-where">{e.school}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="fade" style={{ '--d': '0.1s' }}>
          <h3 className="s-know-label">Toolkit</h3>
          <dl className="s-skills">
            {skillGroups.map((g) => (
              <div key={g.group}>
                <dt>{g.group}</dt>
                <dd>{g.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
          <h3 className="s-know-label">Certifications</h3>
          <ul className="s-awards">
            {certifications.map((c) => (
              <li key={c.title}>
                <span>{c.title}</span>
                <span className="muted">
                  {c.by}, {c.date}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing ---------- */

function Close() {
  return (
    <section id="contact" className="frame s-close">
      <svg className="s-close-rings" viewBox="0 0 600 600" aria-hidden="true">
        {[120, 190, 260, 330, 400].map((r) => (
          <circle key={r} cx="300" cy="300" r={r} />
        ))}
      </svg>
      <div className="s-close-inner">
        <Reveal className="display display--light s-close-title" lines={["Let's build it", <><em>together.</em></>]} />
        <p className="fade">I'm open to full stack roles and interesting collaborations. Email is the quickest way to reach me.</p>
        <div className="s-close-actions fade">
          <a className="pill s-btn" href={`mailto:${profile.email}`}>
            Email me <Arrow />
          </a>
          <a className="pill s-btn s-btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Story(props) {
  useInView();
  return (
    <div className="story">
      <Header {...props} links={nav} overDark />
      <main>
        <Hero theme={props.theme} />
        <Tangle />
        <Approach />
        <WorkTrack />
        <OpenTrack />
        <Know />
        <Close />
      </main>
      <Footer links={nav} />
    </div>
  );
}

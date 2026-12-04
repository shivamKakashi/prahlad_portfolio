// Layout 1: a bright 3D valley, a pinned About panel, project cards,
// an interactive bento grid, a statement, FAQ and contact.
import { useEffect, useRef, useState } from 'react';
import { profile, stats, projects, skills, skillGroups, journey, moreRepos, faq } from './data.js';
import { Arrow, Footer, GitHubIcon, Header, Reveal } from './shared.jsx';
import { useInView, useScene, useScrollProgress } from './hooks.js';

const nav = [
  ['About', 'about'],
  ['Work', 'work'],
  ['Toolkit', 'toolkit'],
  ['FAQ', 'faq'],
];

function Hero({ theme }) {
  const canvas = useRef(null);
  useScene(canvas, theme.scene, 'valley');
  return (
    <section className="hero frame" id="top">
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      <div className="hero-copy">
        <Reveal as="h1" className="display display--xl" lines={["Hi, I'm Prahlad.", <>I build <em>web apps.</em></>]} />
        <p className="hero-sub fade">
          {profile.role} on the MERN stack.
          <br />
          React interfaces, Node.js APIs and MongoDB data models.
        </p>
        <div className="hero-ctas fade">
          <a className="pill pill--ink" href="#work">
            See my work <Arrow />
          </a>
          <a className="pill pill--glass" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </div>

      <div className="hero-chip glass fade">
        <span>{profile.role}</span>
        <span className="sep" />
        <span>{profile.location}</span>
      </div>

      <a className="hero-card glass fade" href={profile.github} target="_blank" rel="noreferrer">
        <span className="hero-card-top">
          <span>On GitHub</span>
          <Arrow />
        </span>
        <span className="hero-card-num">@{profile.githubHandle}</span>
        <span className="hero-card-foot">
          <i className="live" /> {projects.length} featured projects
        </span>
        <svg viewBox="0 0 200 36" className="spark" aria-hidden="true">
          <path d="M0 28 C20 26 30 30 45 22 S70 8 90 16 115 30 135 18 165 4 200 10" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </a>
    </section>
  );
}

function Strip() {
  const items = ['Interfaces that feel quick', 'REST APIs that hold up', 'Data modelled with care'];
  return (
    <section className="strip">
      {items.map((t, i) => (
        <div className="strip-item fade" key={t} style={{ '--d': `${i * 0.1}s` }}>
          <span className="strip-num">0{i + 1}</span>
          <span>{t}</span>
        </div>
      ))}
    </section>
  );
}

function About() {
  const ref = useScrollProgress();
  return (
    <section id="about" className="track" ref={ref}>
      <div className="track-sticky frame frame--dark">
        <div className="about-copy">
          <p className="eyebrow fade">01 / About</p>
          <Reveal className="display display--light" lines={['Frontend to backend.', <>The <em>whole stack.</em></>]} />
          <p className="about-body fade">{profile.summary}</p>
          <ul className="about-facts fade">
            {stats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong> {s.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="about-visual" aria-hidden="true">
          <div className="rings">
            <span />
            <span />
            <span />
          </div>
          <div className="code-card code-card--back" />
          <div className="code-card">
            <div className="code-top">
              <span>prahlad.js</span>
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
            </div>
            <pre>
              <code>
                <b>const</b> prahlad = {'{'}
                {'\n'}  role: <s>'Full Stack Developer'</s>,
                {'\n'}  stack: [<s>'React'</s>, <s>'Node'</s>, <s>'Mongo'</s>],
                {'\n'}  based: <s>'Lucknow'</s>,
                {'\n'}  open: <b>true</b>,
                {'\n'}{'}'}
              </code>
            </pre>
          </div>
        </div>
        <p className="track-hint">Scroll to bring it together</p>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <div className="marquee" aria-label="Skills">
      <div className="marquee-track">
        {[...skills, ...skills].map((s, i) => (
          <span key={i}>
            {s} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="section">
      <div className="section-head">
        <Reveal className="display" lines={[<>Selected <em>work.</em></>]} />
        <p className="fade">Projects I've built, from AI-assisted civic tools to inventory and billing systems.</p>
      </div>
      <div className="grid">
        {projects.map((p, i) => (
          <article className="card fade" key={p.title} style={{ '--d': `${(i % 2) * 0.1}s` }}>
            <div className="card-top">
              <span className="num">
                {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <span className="tag">{p.tag}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <ul className="chips">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="card-links">
              <a href={p.code} target="_blank" rel="noreferrer">
                Code <Arrow />
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer">
                  Live <Arrow />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- Bento: panels you can play with ---------- */

function JourneyPanel() {
  const [active, setActive] = useState(0);
  const item = journey[active];
  return (
    <div className="panel panel--tall fade">
      <div className="panel-head">
        <span>Journey</span>
        <div className="tabs" role="tablist">
          {journey.map((j, i) => (
            <button key={j.tab} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => setActive(i)}>
              {j.tab}
            </button>
          ))}
        </div>
      </div>
      <div className="job" key={item.tab}>
        <p className="big">{item.title}</p>
        <p className="muted">{item.sub}</p>
        <ul className="ticks">
          {item.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <ul className="chips">
          {item.chips.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SkillsPanel() {
  const [group, setGroup] = useState(0);
  return (
    <div className="panel fade" style={{ '--d': '0.08s' }}>
      <div className="panel-head">
        <span>Toolkit</span>
        <span className="muted">{skillGroups[group].items.length} tools</span>
      </div>
      <div className="seg">
        {skillGroups.map((s, i) => (
          <button key={s.group} className={i === group ? 'on' : ''} onClick={() => setGroup(i)}>
            {s.group}
          </button>
        ))}
      </div>
      <ul className="chips chips--lg" key={group}>
        {skillGroups[group].items.map((s, i) => (
          <li key={s} style={{ '--d': `${i * 0.04}s` }}>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

// The flow of the Smart Municipal Complaint System, step by step.
const pipeSteps = ['Complaint submitted', 'JWT verified', 'Classified by OpenAI', 'Fallback rules check', 'Routed to department'];

function PipelinePanel() {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    if (step < 0 || step >= pipeSteps.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), 650);
    return () => clearTimeout(t);
  }, [step]);
  const done = step >= pipeSteps.length;
  return (
    <div className="panel panel--dark fade" style={{ '--d': '0.16s' }}>
      <div className="panel-head">
        <span>How a complaint is sorted</span>
        <span className={`status ${done ? 'ok' : ''}`}>{done ? 'Routed' : step >= 0 ? 'Running' : 'Ready'}</span>
      </div>
      <ol className="pipeline">
        {pipeSteps.map((s, i) => (
          <li key={s} className={i < step || done ? 'done' : i === step ? 'now' : ''}>
            <i />
            {s}
          </li>
        ))}
      </ol>
      <button className="pill pill--mint" onClick={() => setStep(0)} disabled={step >= 0 && !done}>
        {done ? 'Run again' : 'Run the pipeline'}
      </button>
    </div>
  );
}

function ReposPanel() {
  const [all, setAll] = useState(false);
  const shown = all ? moreRepos : moreRepos.slice(0, 3);
  return (
    <div className="panel panel--wide panel--soft fade" style={{ '--d': '0.1s' }}>
      <div className="panel-head">
        <span>More on GitHub</span>
        <button className="pill pill--small" onClick={() => setAll(!all)}>
          {all ? 'Show fewer' : `Show all ${moreRepos.length}`}
        </button>
      </div>
      <ul className="repos">
        {shown.map((r) => (
          <li key={r.title}>
            <a href={r.code} target="_blank" rel="noreferrer">
              <span className="repo-name">
                {r.title} <Arrow />
              </span>
              <span className="repo-desc">{r.desc}</span>
              <span className="repo-stack">{r.lang}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Bento() {
  return (
    <section className="section" id="toolkit">
      <div className="section-head">
        <Reveal className="display" lines={[<>Everything in <em>its place.</em></>]} />
        <p className="fade">My journey, tools and code, laid out so you can explore. These panels work, so give them a try.</p>
      </div>
      <div className="bento">
        <JourneyPanel />
        <SkillsPanel />
        <PipelinePanel />
        <ReposPanel />
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="frame frame--gradient statement">
      <div className="statement-rings" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="eyebrow fade">How I work</p>
      <Reveal className="display display--xl display--light" lines={['Clean code ships.', <>Good products <em>last.</em></>]} />
      <div className="statement-cols">
        {['Readable components and clear APIs.', 'Interfaces that respond quickly.', 'Code the next person can pick up.'].map((t, i) => (
          <p className="fade" key={t} style={{ '--d': `${i * 0.1}s` }}>
            {t}
          </p>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="section faq">
      <Reveal className="display" lines={['Good questions.', <span key="a" className="muted-ink">Straight answers.</span>]} />
      <div className="faq-list fade">
        {faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>
              {f.q}
              <span className="plus" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact frame frame--gradient" id="contact">
      <div className="blob" aria-hidden="true" />
      <p className="eyebrow fade">Open to new roles</p>
      <Reveal className="display display--light" lines={['Have a role or a project?', <><em>Say hello.</em></>]} />
      <div className="contact-actions fade">
        <a className="pill pill--accent pill--lg" href={`mailto:${profile.email}`}>
          {profile.email} <Arrow />
        </a>
        <a className="pill pill--line-light pill--lg" href={profile.github} target="_blank" rel="noreferrer">
          <GitHubIcon /> GitHub
        </a>
      </div>
      <p className="phone fade">{profile.phone}</p>
    </section>
  );
}

export default function Classic(props) {
  useInView();
  return (
    <>
      <Header {...props} links={nav} />
      <main>
        <Hero theme={props.theme} />
        <Strip />
        <About />
        <Marquee />
        <Work />
        <Bento />
        <Statement />
        <Faq />
        <Contact />
      </main>
      <Footer links={nav} />
    </>
  );
}

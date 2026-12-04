// Pieces shared by both layouts: icons, the headline reveal and the header.
import { useEffect, useState } from 'react';
import { THEMES } from './themes.js';
import { profile } from './data.js';

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const GitHubIcon = () => (
  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

/** Headline whose lines slide up out of a mask when scrolled into view. */
export function Reveal({ lines, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={`mask ${className}`}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i}>
          <span style={{ '--i': i }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

function ThemePicker({ theme, onChange }) {
  return (
    <div className="themes" role="radiogroup" aria-label="Colour theme">
      {THEMES.map((t) => (
        <button
          key={t.id}
          role="radio"
          aria-checked={t.id === theme.id}
          aria-label={`${t.name} theme`}
          title={t.name}
          className={`swatch ${t.id === theme.id ? 'on' : ''}`}
          style={{ '--s1': t.swatch[0], '--s2': t.swatch[1], '--s3': t.swatch[2] }}
          onClick={() => onChange(t)}
        />
      ))}
    </div>
  );
}

const layoutOptions = [
  {
    id: 'classic',
    name: 'Layout 1: Bento',
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <rect x="1.5" y="1.5" width="5.5" height="5.5" rx="1.2" />
        <rect x="9" y="1.5" width="5.5" height="5.5" rx="1.2" />
        <rect x="1.5" y="9" width="13" height="5.5" rx="1.2" />
      </svg>
    ),
  },
  {
    id: 'story',
    name: 'Layout 2: Story',
    icon: (
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <rect x="1.5" y="1.5" width="13" height="7" rx="1.2" />
        <rect x="1.5" y="10.5" width="13" height="1.5" rx=".75" />
        <rect x="1.5" y="13.5" width="8" height="1.5" rx=".75" />
      </svg>
    ),
  },
];

function LayoutPicker({ layout, onChange }) {
  return (
    <div className="layouts" role="radiogroup" aria-label="Layout">
      {layoutOptions.map((o) => (
        <button
          key={o.id}
          role="radio"
          aria-checked={o.id === layout}
          aria-label={o.name}
          title={o.name}
          className={o.id === layout ? 'on' : ''}
          onClick={() => onChange(o.id)}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}

/** Floating header. `overDark` lightens it while it sits over a dark hero. */
export function Header({ theme, onTheme, layout, onLayout, links, overDark = false }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`nav ${solid || open ? 'nav--solid' : overDark ? 'nav--light' : ''}`}>
      <a href="#top" className="brand">
        PN<span>.</span>
      </a>
      <nav className={`nav-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <div className="nav-end">
        <LayoutPicker layout={layout} onChange={onLayout} />
        <ThemePicker theme={theme} onChange={onTheme} />
        <a className="pill pill--glass hide-sm" href="#contact">
          Say hello <Arrow />
        </a>
        <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}

export function Footer({ links }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#top" className="brand brand--lg">
          PN<span>.</span>
        </a>
        <p>{profile.role} · MERN stack</p>
        <a className="footer-mail" href={`mailto:${profile.email}`}>
          {profile.email} <Arrow />
        </a>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <nav>
          <a href="#top">Home</a>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        </nav>
      </div>
    </footer>
  );
}

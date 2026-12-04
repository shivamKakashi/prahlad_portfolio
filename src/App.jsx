import { lazy, Suspense, useState } from 'react';
import { initialTheme } from './themes.js';
import { initialLayout } from './layouts.js';
import Classic from './Classic.jsx';

// Layout 2 is only downloaded when someone picks it.
const Story = lazy(() => import('./Story.jsx'));

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing can block storage; the choice still applies for this visit.
  }
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const [layout, setLayout] = useState(initialLayout);

  const changeTheme = (t) => {
    if (t.id === theme.id) return;
    const root = document.documentElement;
    // Fade every colour for a moment while switching.
    root.classList.add('theming');
    root.dataset.theme = t.id;
    setTimeout(() => root.classList.remove('theming'), 650);
    save('theme', t.id);
    setTheme(t);
  };

  const changeLayout = (l) => {
    if (l === layout) return;
    save('layout', l);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLayout(l);
  };

  const props = { theme, onTheme: changeTheme, layout, onLayout: changeLayout };
  return layout === 'story' ? (
    <Suspense fallback={<div className="layout-loading" />}>
      <Story key="story" {...props} />
    </Suspense>
  ) : (
    <Classic key="classic" {...props} />
  );
}

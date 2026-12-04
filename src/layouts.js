// Page layouts. Both use the same content (data.js) and colour themes (themes.js).
export const LAYOUTS = ['classic', 'story'];

export function initialLayout() {
  try {
    return localStorage.getItem('layout') === 'story' ? 'story' : 'classic';
  } catch {
    return 'classic';
  }
}

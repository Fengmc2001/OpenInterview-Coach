import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CoachApp from '../app/coach';
import '../app/globals.css';

const root = document.getElementById('root');

if (!root) throw new Error('The application root element is missing.');

const incoming = new URLSearchParams(window.location.search);
const params = new URLSearchParams();
for (const key of ['ui', 'deck']) {
  const value = incoming.get(key);
  if (value && ['ja', 'en', 'zh'].includes(value)) params.set(key, value);
}
document.documentElement.lang = params.get('ui') || 'ja';
createRoot(root).render(
  <StrictMode>
    <CoachApp search={params.size ? "?" + params : ""} />
  </StrictMode>,
);

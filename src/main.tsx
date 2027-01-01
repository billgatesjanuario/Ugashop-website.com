import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Keep canonical and og:url synchronized with the deployed domain
const pageUrl = `${window.location.origin}${window.location.pathname}`;

let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
if (!canonical) {
  canonical = document.createElement('link');
  canonical.rel = 'canonical';
  document.head.appendChild(canonical);
}
canonical.href = pageUrl;

let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
if (!ogUrl) {
  ogUrl = document.createElement('meta');
  ogUrl.setAttribute('property', 'og:url');
  document.head.appendChild(ogUrl);
}
ogUrl.content = pageUrl;

createRoot(document.getElementById('root')!).render(<App />);

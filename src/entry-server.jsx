// Build-time entry: renders the page to static HTML (see scripts/prerender.js).
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';

export function render() {
  return renderToStaticMarkup(<App />);
}

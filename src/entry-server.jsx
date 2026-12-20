// Build-time entry: renders each page to static HTML (see scripts/prerender.js).
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';
import TypeScriptPage from './pages/TypeScript.jsx';

const pages = {
  home: App,
  typescript: TypeScriptPage,
};

export function render(page = 'home') {
  const Page = pages[page];
  if (!Page) throw new Error(`no page named ${page}`);
  return renderToStaticMarkup(<Page />);
}

// Build-time entry: renders each page to static HTML (see scripts/prerender.js).
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App.jsx';
import LanguageTranscribePage from './pages/LanguageTranscribe.jsx';
import NotFoundPage from './pages/NotFound.jsx';

const pages = {
  home: App,
  'language-transcribe': LanguageTranscribePage,
  'not-found': NotFoundPage,
};

export function render(page = 'home') {
  const Page = pages[page];
  if (!Page) throw new Error(`no page named ${page}`);
  return renderToStaticMarkup(<Page />);
}

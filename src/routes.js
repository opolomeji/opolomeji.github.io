// The site's URLs. Used at build time (scripts/prerender.js writes one HTML file
// for each) and in the browser (src/router.js moves between them without
// reloading).

// The home page's sections, each with its own URL: /features shows the home page
// scrolled to its features. `id` is the section's element id.
export const sections = [
  {
    path: '',
    id: 'top',
    title: 'Ọpọlọ Méjì: Two brains, one codebase',
    description:
      'Ọpọlọ Méjì is a fast code editor where you and your AI code as one team. Download for macOS, Windows and Linux.',
  },
  {
    path: 'features',
    id: 'features',
    title: 'Features · Ọpọlọ Méjì',
    description:
      'AI agents that work beside you, local models, Second Brain, git and more: what the Ọpọlọ Méjì code editor can do.',
  },
  {
    path: 'name',
    id: 'name',
    title: 'The name · Ọpọlọ Méjì',
    description: 'Ọpọlọ Méjì is Yorùbá for “two brains”: what the name and the mark mean, and how to say it.',
  },
  {
    path: 'download',
    id: 'download',
    title: 'Download · Ọpọlọ Méjì',
    description: 'Download Ọpọlọ Méjì for macOS, Windows and Linux, or install it with one command.',
  },
];

// Pages with their own HTML file (path → the file's <!--app:NAME--> page name).
export const pages = {
  'language-transcribe': 'language-transcribe',
};

// Old URLs, sent on by 404.html.
export const moved = {
  'language-transcribe/': 'language-transcribe',
  typescript: 'language-transcribe',
  'typescript/': 'language-transcribe',
};

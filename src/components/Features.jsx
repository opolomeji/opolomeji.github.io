import {
  AccountsIcon,
  AgentsIcon,
  ExplainIcon,
  FastIcon,
  GitIcon,
  LocalModelIcon,
  ProtectIcon,
  ScheduleIcon,
  SecondBrainIcon,
  YorubaIcon,
} from './FeatureIcons.jsx';

const features = [
  {
    title: 'Multiple AI agents, in real time',
    Icon: AgentsIcon,
    body: 'Run several agents side by side: one writes, one reviews, one writes the tests. They work alongside you as you type, and you can see what each one is doing at every moment.',
  },
  {
    title: 'Plug in your local model',
    Icon: LocalModelIcon,
    body: 'Connect a model running on your own machine straight to the editor. No cloud account, no API key, and your code never leaves your computer.',
  },
  {
    title: 'Lock and protect your IDE',
    Icon: ProtectIcon,
    body: 'Every change an agent makes is logged, so you can see who did what and roll it back. Guard rails keep agents away from secrets and files you mark as off-limits.',
  },
  {
    title: 'Understand every line',
    Icon: ExplainIcon,
    body: 'Ask about any line an agent adds and get a plain-language explanation of what it does and why it’s there. You stay the one who knows the code.',
  },
  {
    title: 'Second Brain, your task tracker',
    Icon: SecondBrainIcon,
    body: 'The Second Brain pane suggests the next five tasks for your repository, each linked to its file and line. The editor finds them itself, without AI: while the pane is open it checks git every few seconds for conflicts, commits to pull or push and changes to commit, and looks for editor errors, untested changes and TODO comments. Connect an AI by API and it also picks the top three (untick “Let AI pick my next tasks” to stop it), but only when you open a file or project, add, finish or remove a task, or come back after a while away. Its picks are kept for each project. Add your own tasks with the files to work on, queue suggestions, skip them, or hand one to the AI in a click.',
  },
  {
    title: 'Light and fast, built in Rust',
    Icon: FastIcon,
    body: 'Written from the ground up in Rust. It opens instantly, stays smooth in huge projects, and uses a fraction of the memory of Electron-based editors.',
  },
  {
    title: 'Code in Yoruba, a major dialect in West Africa',
    Icon: YorubaIcon,
    body: 'Full support for projects written in the Yoruba language, with correct tone marks and sub-dots in names, strings and comments, everywhere from the editor to search.',
  },
  {
    title: 'Scheduled commits and pushes',
    Icon: ScheduleIcon,
    body: 'Choose the times when commits and pushes are allowed. Agents can keep working outside those hours, but their changes wait for the next window, so nothing lands in your repository when you aren’t around to review it.',
  },
  {
    title: 'Git, built in',
    Icon: GitIcon,
    body: 'Stage, commit, push, pull and fetch, switch branches, merge, rebase and cherry-pick from the Source Control pane. When one stops on conflicts, continue, skip or abort it, and undo or redo the last commit, merge, rebase, cherry-pick or pull.',
  },
  {
    title: 'Several accounts, signed in at once',
    Icon: AccountsIcon,
    body: 'Sign in to GitHub in the browser, or to any git host with a personal access token, and stay signed in to as many accounts as you need. Source Control lists each one, and each signs out on its own.',
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="wrap">
        <div className="features-head">
          <h2>What it does</h2>
          <p>Ọpọlọ Méjì is built around the pair from the start, with features including:</p>
        </div>
        <div className="feature-list">
          {features.map(({ title, Icon, body }, i) => {
            // Like the reference layout: the icon swaps sides on every row.
            const flip = Math.floor(i / 2) % 2 === 1;
            return (
              <article key={title} className={`feature${flip ? ' flip' : ''}`}>
                <h3>{title}</h3>
                <div className="feature-body">
                  <div className="feature-icon">
                    <Icon />
                  </div>
                  <p>{body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

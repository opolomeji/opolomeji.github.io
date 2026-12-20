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
    body: 'Get a whole team on your code. One agent writes, another reviews, a third writes the tests, all working next to you as you type. You can see what each one is doing at any moment.',
  },
  {
    title: 'Plug in your local model',
    Icon: LocalModelIcon,
    body: 'Use an AI that runs on your own computer. No cloud account, no API key, no bill, and your code never leaves your machine.',
  },
  {
    title: 'Lock and protect your IDE',
    Icon: ProtectIcon,
    body: 'Let agents work without worrying. Every change they make is recorded, so you can see who did what and undo it. Your secrets and the files you mark off-limits stay out of reach.',
  },
  {
    title: 'Understand every line',
    Icon: ExplainIcon,
    body: 'Never ship code you don’t understand. Ask about any line an agent writes and get a plain explanation of what it does and why. You stay in charge of your code.',
  },
  {
    title: 'Second Brain, your task tracker',
    Icon: SecondBrainIcon,
    body: 'Never wonder what to do next. Second Brain reads your project and lines up your next five tasks: conflicts to fix, changes to commit, errors, untested code and forgotten TODOs. One click opens the right file. Add AI and it tells you which three matter most.',
  },
  {
    title: 'Light and fast, built in Rust',
    Icon: FastIcon,
    body: 'No waiting, no lag. Built from scratch in Rust, it opens instantly, stays smooth in huge projects and uses a fraction of the memory of Electron-based editors.',
  },
  {
    title: 'Code in Yoruba, a major dialect in West Africa',
    Icon: YorubaIcon,
    body: 'Write your code in Yoruba. Tone marks and sub-dots show up correctly in names, strings and comments, everywhere from the editor to search.',
  },
  {
    title: 'Scheduled commits and pushes',
    Icon: ScheduleIcon,
    body: 'Nothing lands while you’re away. Choose the hours when commits and pushes are allowed. Agents can keep working, but their changes wait until you’re back to review them.',
  },
  {
    title: 'Git, built in',
    Icon: GitIcon,
    body: 'Everything you do in git, without leaving the editor. Commit, push, pull, fetch, switch branches, merge, rebase and cherry-pick in a few clicks. Stuck on a conflict? Continue, skip or abort, and undo or redo your last step.',
  },
  {
    title: 'Several accounts, signed in at once',
    Icon: AccountsIcon,
    body: 'Work and personal accounts, side by side. Sign in to GitHub in your browser, or to any git host with a personal access token, and stay signed in to as many accounts as you need. Sign each one out on its own.',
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

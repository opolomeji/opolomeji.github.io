// Line-art feature icons in the brand palette. All share a 160x110 canvas.
const INK = '#0E1220';
const OSAN = '#FF7A3D';
const OMI = '#22C3B0';
const PAPER = '#fff';
const MUTE = '#0E122026';

const Svg = ({ children, label }) => (
  <svg viewBox="0 0 160 110" width="160" height="110" role="img" aria-label={label}>
    {children}
  </svg>
);

// A window frame: rounded box with a title bar.
const Win = ({ x = 4, y = 4, w = 152, h = 102 }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="8" fill={PAPER} stroke={INK} strokeWidth="5" />
    <path d={`M${x + 2.5} ${y + 18}H${x + w - 2.5}`} stroke={INK} strokeWidth="4" />
  </>
);

export const AgentsIcon = () => (
  <Svg label="Several AI agents working at once">
    <Win />
    {[
      [38, OSAN, 56],
      [62, OMI, 80],
      [86, OSAN, 44],
    ].map(([cy, col, len]) => (
      <g key={cy}>
        <circle cx="28" cy={cy} r="8" fill="none" stroke={col} strokeWidth="5" />
        <path d={`M46 ${cy}h${len}`} stroke={MUTE} strokeWidth="6" strokeLinecap="round" />
      </g>
    ))}
    <circle cx="134" cy="38" r="5" fill={OMI}>
      <animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite" />
    </circle>
  </Svg>
);

export const LocalModelIcon = () => (
  <Svg label="A local model plugged into the editor">
    <rect x="6" y="22" width="58" height="66" rx="8" fill={PAPER} stroke={INK} strokeWidth="5" />
    {[22, 35, 48].map((x) => (
      <path key={x} d={`M${x} 14v8M${x} 88v8`} stroke={INK} strokeWidth="4" />
    ))}
    <text x="35" y="61" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="17" fill={INK}>LLM</text>
    <path d="M64 55h24" stroke={OSAN} strokeWidth="5" strokeLinecap="round" />
    <circle cx="92" cy="55" r="5" fill={OSAN} />
    <rect x="96" y="22" width="60" height="66" rx="8" fill={PAPER} stroke={INK} strokeWidth="5" />
    <path d="M98.5 38H153.5" stroke={INK} strokeWidth="4" />
    <path d="M106 52h26M106 64h38M106 76h18" stroke={OMI} strokeWidth="5" strokeLinecap="round" />
  </Svg>
);

export const ProtectIcon = () => (
  <Svg label="A shield guarding a log of changes">
    <Win x={4} y={4} w={104} h={102} />
    {[38, 52, 66, 80, 94].map((y, i) => (
      <path key={y} d={`M16 ${y}h${[60, 44, 70, 38, 54][i]}`} stroke={i === 2 ? OSAN : MUTE} strokeWidth="6" strokeLinecap="round" />
    ))}
    <path d="M126 26l28 10v22c0 20-12 32-28 40-16-8-28-20-28-40V36z" fill={PAPER} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M114 60l9 9 17-19" fill="none" stroke={OMI} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const ExplainIcon = () => (
  <Svg label="An added line of code with an explanation beside it">
    <Win />
    <path d="M18 38h34M18 52h52" stroke={MUTE} strokeWidth="6" strokeLinecap="round" />
    <rect x="10" y="60" width="140" height="16" fill="#22C3B022" />
    <text x="16" y="73" fontFamily="JetBrains Mono, monospace" fontWeight="700" fontSize="15" fill={OMI}>+</text>
    <path d="M32 68h44" stroke={OMI} strokeWidth="6" strokeLinecap="round" />
    <path d="M18 90h28" stroke={MUTE} strokeWidth="6" strokeLinecap="round" />
    <path d="M92 30h52a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6h-30l-8 8v-8h-14a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill={PAPER} stroke={OSAN} strokeWidth="4" strokeLinejoin="round" />
    <text x="118" y="49" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="16" fill={OSAN}>?</text>
  </Svg>
);

export const FastIcon = () => {
  const teeth = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI * 2) / 10;
    return <rect key={i} x="-6" y="-46" width="12" height="12" rx="2" fill={INK} transform={`rotate(${(a * 180) / Math.PI})`} />;
  });
  return (
    <Svg label="A cog with a lightning bolt: built in Rust">
      <g transform="translate(80 55)">
        {teeth}
        <circle r="37" fill={PAPER} stroke={INK} strokeWidth="6" />
        <path d="M5-24L-14 4h13l-5 22 20-30H1z" fill={OSAN} stroke={OSAN} strokeWidth="2" strokeLinejoin="round" />
      </g>
    </Svg>
  );
};

export const YorubaIcon = () => (
  <Svg label="Yoruba letters with tone marks">
    <rect x="34" y="6" width="98" height="98" rx="12" fill={PAPER} stroke={INK} strokeWidth="6" />
    <text x="83" y="78" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="58" fill={INK}>Ọ̀</text>
    <path d="M48 92h70" stroke={OMI} strokeWidth="5" strokeLinecap="round" />
  </Svg>
);

export const ScheduleIcon = () => (
  <Svg label="A clock above a line of commits being pushed">
    <circle cx="44" cy="50" r="34" fill={PAPER} stroke={INK} strokeWidth="5" />
    <path d="M44 30v20l13 9" fill="none" stroke={OSAN} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M92 92h60" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <circle cx="100" cy="92" r="7" fill={PAPER} stroke={INK} strokeWidth="4" />
    <circle cx="124" cy="92" r="7" fill={PAPER} stroke={INK} strokeWidth="4" />
    <circle cx="148" cy="92" r="7" fill={OMI} stroke={INK} strokeWidth="4" />
    <path d="M148 72V24M136 36l12-12 12 12" fill="none" stroke={OMI} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const GitIcon = () => (
  <Svg label="A branch leaving the main line and merging back">
    <path d="M20 84H140" stroke={INK} strokeWidth="5" strokeLinecap="round" />
    <path d="M44 84C44 50 60 34 80 34S116 50 116 84" fill="none" stroke={OSAN} strokeWidth="5" strokeLinecap="round" />
    {[20, 44, 116, 140].map((x) => (
      <circle key={x} cx={x} cy="84" r="9" fill={x === 140 ? OMI : PAPER} stroke={INK} strokeWidth="4" />
    ))}
    <circle cx="80" cy="34" r="9" fill={PAPER} stroke={OSAN} strokeWidth="4" />
    <path d="M73 14h14" stroke={OMI} strokeWidth="5" strokeLinecap="round" />
  </Svg>
);

// One signed-in account: a card with a face and a tick.
const Account = ({ x, y, col }) => (
  <g>
    <rect x={x} y={y} width="74" height="46" rx="8" fill={PAPER} stroke={INK} strokeWidth="5" />
    <circle cx={x + 20} cy={y + 18} r="7" fill="none" stroke={col} strokeWidth="4" />
    <path d={`M${x + 9} ${y + 38}c3-7 19-7 22 0`} fill="none" stroke={col} strokeWidth="4" strokeLinecap="round" />
    <path d={`M${x + 40} ${y + 17}h22M${x + 40} ${y + 29}h14`} stroke={MUTE} strokeWidth="5" strokeLinecap="round" />
  </g>
);

export const AccountsIcon = () => (
  <Svg label="Several git accounts signed in at once">
    <Account x={14} y={10} col={OMI} />
    <Account x={42} y={34} col={OSAN} />
    <Account x={70} y={58} col={OMI} />
  </Svg>
);

// A task list: a header with the Second Brain dot, then tasks with tick boxes.
export const SecondBrainIcon = () => (
  <Svg label="A list of suggested tasks, the first one ticked">
    <Win />
    <circle cx="16" cy="13" r="3.5" fill={OMI} />
    {[
      [40, true, 70],
      [62, false, 84],
      [84, false, 56],
    ].map(([y, done, len]) => (
      <g key={y}>
        <rect x="18" y={y - 8} width="16" height="16" rx="4" fill={done ? OMI : PAPER} stroke={INK} strokeWidth="4" />
        {done && <path d={`M21 ${y}l4 4 7-8`} fill="none" stroke={PAPER} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
        <path d={`M44 ${y}h${len}`} stroke={done ? MUTE : y === 62 ? OSAN : MUTE} strokeWidth="6" strokeLinecap="round" />
      </g>
    ))}
  </Svg>
);

/*
 * Small drawings that sketch themselves as they scroll into view, then carry a moving light along
 * their connections. The movement is in globals.css under ".service".
 */

function Diagram({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 150"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="service-diagram h-auto w-full max-w-md"
      style={{ "--tone": tone } as React.CSSProperties}
    >
      {children}
    </svg>
  );
}

const Shape = ({ d }: { d: string }) => <path d={d} pathLength="1" className="service-shape" />;

/** A connection: a faint line with a light travelling along it. */
function Wire({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} pathLength="1" className="service-wire" />
      <path d={d} pathLength="1" className="service-light" style={{ animationDelay: `${delay}s` }} />
    </>
  );
}

const box = (x: number, y: number, width: number, height: number) => `M${x} ${y}h${width}v${height}h${-width}z`;

/** Browser, server, database. */
export function StackDiagram() {
  return (
    <Diagram tone="var(--primary)">
      <Shape d={box(10, 25, 120, 100)} />
      <Shape d="M10 45h120M24 62h52M24 76h88M24 90h70M24 108h30" />
      <Wire d="M130 75h50" />
      <Shape d={box(180, 45, 80, 60)} />
      <Shape d="M196 65h48M196 85h48" />
      <Wire d="M260 75h50" delay={0.7} />
      <Shape d="M310 45c0-14 76-14 76 0v60c0 14-76 14-76 0z" />
      <Shape d="M310 45c0 14 76 14 76 0M310 75c0 14 76 14 76 0" />
    </Diagram>
  );
}

/** One container, running in three places. */
export function CloudDiagram() {
  return (
    <Diagram tone="var(--live)">
      <Shape d="M20 55l50-24 50 24v46l-50 24-50-24z" />
      <Shape d="M20 55l50 24 50-24M70 79v46" />
      <Wire d="M120 78C200 78 190 28 280 28" />
      <Wire d="M120 78H280" delay={0.5} />
      <Wire d="M120 78C200 78 190 128 280 128" delay={1} />
      <Shape d={`${box(280, 12, 106, 32)}M296 28h40M368 28h2`} />
      <Shape d={`${box(280, 59, 106, 32)}M296 75h40M368 75h2`} />
      <Shape d={`${box(280, 106, 106, 32)}M296 122h40M368 122h2`} />
    </Diagram>
  );
}

/** Your app sends a prompt through the layers of a model, and the answer arrives line by line. */
export function LlmDiagram() {
  const layers = [
    { x: 160, nodes: [45, 105] },
    { x: 200, nodes: [25, 75, 125] },
    { x: 240, nodes: [45, 105] },
  ];
  const links = layers.flatMap((layer, index) => {
    const next = layers[index + 1];
    if (!next) return [];
    return layer.nodes.flatMap((from) => next.nodes.map((to) => `M${layer.x + 7} ${from}L${next.x - 7} ${to}`));
  });
  return (
    <Diagram tone="oklch(0.72 0.14 350)">
      <Shape d={`${box(10, 40, 92, 70)}M10 56h92M24 72h52M24 88h34`} />
      <Wire d="M102 75C128 75 128 45 153 45" />
      <Wire d="M102 75C128 75 128 105 153 105" delay={0.2} />
      {links.map((d, index) => (
        <Wire key={d} d={d} delay={0.5 + (index % 5) * 0.2} />
      ))}
      {layers.flatMap(({ x, nodes }) =>
        nodes.map((y) => <Shape key={`${x}-${y}`} d={`M${x - 7} ${y}a7 7 0 1 0 14 0a7 7 0 1 0-14 0`} />),
      )}
      <Wire d="M247 45C274 45 274 75 300 75" delay={1} />
      <Wire d="M247 105C274 105 274 75 300 75" delay={1.2} />
      <Shape d={`${box(300, 40, 86, 70)}M314 58h58M314 75h58M314 92h32`} />
    </Diagram>
  );
}

/** A request goes to a supervisor, which hands work to its specialists. */
export function AgentDiagram() {
  return (
    <Diagram tone="oklch(0.72 0.14 350)">
      <Shape d={`${box(10, 50, 92, 50)}M26 68h60M26 82h36`} />
      <Wire d="M102 75h62" />
      <Shape d="M164 75a34 34 0 1 0 68 0a34 34 0 1 0-68 0" />
      <Shape d="M184 75a14 14 0 1 0 28 0a14 14 0 1 0-28 0" />
      <Wire d="M225 54C250 26 260 26 290 26" delay={0.5} />
      <Wire d="M232 75h58" delay={0.8} />
      <Wire d="M225 96C250 124 260 124 290 124" delay={1.1} />
      <Shape d="M290 26a10 10 0 1 0 20 0a10 10 0 1 0-20 0M322 26h64" />
      <Shape d="M290 75a10 10 0 1 0 20 0a10 10 0 1 0-20 0M322 75h48" />
      <Shape d="M290 124a10 10 0 1 0 20 0a10 10 0 1 0-20 0M322 124h58" />
    </Diagram>
  );
}

/** A booking is paid, the server checks the payment, and an invoice follows. */
export function PaymentDiagram() {
  return (
    <Diagram tone="var(--primary)">
      <Shape d={`${box(10, 35, 92, 80)}M10 55h92M32 27v14M80 27v14`} />
      <Shape d="M26 71h12M50 71h12M74 71h12M26 87h12M50 87h12M26 102h12" />
      <Wire d="M102 75h64" />
      <Shape d="M200 36l34 12v28c0 20-14 32-34 40-20-8-34-20-34-40V48z" />
      <Shape d="M186 75l10 11 19-21" />
      <Wire d="M234 75h66" delay={0.7} />
      <Shape d="M300 25h56l24 24v76h-80zM356 25v24h24" />
      <Shape d="M314 62h52M314 78h52M314 94h30M314 110h20M352 110h14" />
    </Diagram>
  );
}

/** A request passes the lock before it reaches the account. */
export function ApiDiagram() {
  return (
    <Diagram tone="oklch(0.72 0.11 235)">
      <Shape d={`${box(10, 45, 96, 60)}M28 65l-8 10 8 10M88 65l8 10-8 10M52 90l12-30`} />
      <Wire d="M106 75h66" />
      <Shape d={box(172, 66, 56, 46)} />
      <Shape d="M184 66V52a16 16 0 0 1 32 0v14M200 84v10" />
      <Wire d="M228 75h62" delay={0.7} />
      <Shape d={box(290, 40, 96, 70)} />
      <Shape d="M304 68a10 10 0 1 0 20 0a10 10 0 1 0-20 0M298 98c2-20 30-20 32 0M344 64h28M344 78h28M344 92h16" />
    </Diagram>
  );
}

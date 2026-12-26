import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const headline = ["Explore.", "Suggest.", "Buy."];

const ROW = 84;
const lanes = { main: 16, backend: 40, cloud: 64, ai: 88 } as const;
type Lane = keyof typeof lanes;

// Drawn like git log. Every entry is real work described on the portfolio or in a repository.
const history: { lane: Lane; title: string; detail: string; href?: string }[] = [
  { lane: "main", title: "Available for new projects", detail: "Read the full portfolio", href: site.social.portfolio },
  { lane: "main", title: "WorkLance", detail: "Freelance marketplace with escrow flow", href: "/projects/worklance" },
  { lane: "cloud", title: "Real-Time User Editor", detail: "Deployed on AWS with Docker and ECS", href: "/projects/real-time-user-editor" },
  { lane: "ai", title: "PrepFlow", detail: "AI tutor built with LangChain", href: "/projects/prepflow" },
  { lane: "backend", title: "BookFlow CRM", detail: "Bookings with Razorpay payments", href: "/projects/bookflow-crm" },
  { lane: "main", title: "Student Auth System", detail: "Secure login API with Node.js", href: "/projects/student-auth-system" },
];

const height = history.length * ROW;
const rowCentre = (index: number) => index * ROW + ROW / 2;
const top = rowCentre(0);
const bottom = rowCentre(history.length - 1);

/** Paths run from the oldest commit up to the newest, so they draw in the order the work happened. */
function lanePath(lane: Lane): string {
  const x = lanes[lane];
  const main = lanes.main;
  if (lane === "main") return `M${main} ${bottom}V${top}`;
  return `M${main} ${bottom}C${main} ${bottom - 40} ${x} ${bottom - 24} ${x} ${bottom - 64}V${top + 64}C${x} ${top + 24} ${main} ${top + 40} ${main} ${top}`;
}

const laneOrder: Lane[] = ["ai", "cloud", "backend", "main"];

export function PortfolioIntro() {
  return (
    <section aria-labelledby="portfolio-title" className="relative -mt-16 overflow-hidden border-b pt-16">
      <div className="container-page grid gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2
            id="portfolio-title"
            aria-label={headline.join(" ")}
            className="text-[clamp(3.4rem,11vw,8rem)] leading-[0.92] font-semibold tracking-[-0.055em]"
          >
            {headline.map((word, index) => (
              <span key={word} aria-hidden="true" className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <span className="name-rise block" style={{ animationDelay: `${index * 90}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h2>
          <p className="mt-7 text-primary">Real full-stack projects with the complete source code</p>
          <p className="mt-4 max-w-lg text-lg leading-8 text-pretty text-muted-foreground">
            Explore working projects, see how each one is built, and buy the code you want to learn from or build on.
            Can&apos;t find the right one? Suggest it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/projects">Explore projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Suggest a project</Link>
            </Button>
          </div>
        </div>

        <div className="git-graph">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">&gt;</span> git log --graph --all
          </p>
          <div className="relative mt-3">
            <svg
              aria-hidden="true"
              width="104"
              height={height}
              viewBox={`0 0 104 ${height}`}
              fill="none"
              strokeWidth="2"
              strokeLinecap="round"
              className="pointer-events-none absolute top-0 left-0"
            >
              {laneOrder.map((lane) => (
                <g key={lane} data-lane={lane}>
                  <path d={lanePath(lane)} pathLength="1" className="lane-line" />
                  <path d={lanePath(lane)} pathLength="1" className="lane-pulse" />
                </g>
              ))}
              {history.map((entry, index) => (
                <g key={entry.title} data-lane={entry.lane}>
                  <circle
                    cx={lanes[entry.lane]}
                    cy={rowCentre(index)}
                    r="6"
                    className="lane-node"
                    style={{ animationDelay: `${300 + (history.length - 1 - index) * 200}ms` }}
                  />
                </g>
              ))}
            </svg>
            <ol aria-label="Selected work">
              {history.map((entry, index) => (
                <li
                  key={entry.title}
                  data-row={entry.lane}
                  className="commit-row flex items-center pl-[7.25rem]"
                  style={{ height: ROW, animationDelay: `${300 + (history.length - 1 - index) * 200}ms` }}
                >
                  <CommitText {...entry} />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function CommitText({ title, detail, href }: { title: string; detail: string; href?: string }) {
  const content = (
    <>
      <span className="block text-lg leading-6 font-medium">{title}</span>
      <span className="mt-0.5 block text-sm leading-5 text-muted-foreground">{detail}</span>
    </>
  );
  const linkStyle = "block w-full rounded-lg py-2 transition-transform duration-300 ease-out-soft hover:translate-x-1.5";
  if (!href) return <div className="py-2">{content}</div>;
  if (href.startsWith("/"))
    return (
      <Link href={href} className={linkStyle}>
        {content}
      </Link>
    );
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
      {content}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

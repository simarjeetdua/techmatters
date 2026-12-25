"use client";

import { CheckIcon, CopyIcon, FileArchiveIcon, PauseIcon, PlayIcon, SearchIcon, SquareCodeIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface HeroDemoProject {
  slug: string;
  title: string;
  meta: string;
}

const steps = [
  { label: "Discover", caption: "Search real projects by technology or difficulty." },
  { label: "Preview", caption: "See the interface on desktop and mobile first." },
  { label: "Launch", caption: "Once it is yours, open it in VS Code and follow the steps." },
] as const;

const launchOptions = [
  { icon: SquareCodeIcon, label: "Open in VS Code" },
  { icon: FileArchiveIcon, label: "Download ZIP" },
  { icon: CopyIcon, label: "Copy git command" },
];

const setupLines = ["Project folder opened", "Setup steps for each folder", "Environment variables explained"];

export function HeroDemo({ projects }: { projects: HeroDemoProject[] }) {
  const [step, setStep] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <section
      aria-label="How a project launch looks"
      data-paused={stopped || hovered}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/50"
    >
      <div className="flex items-stretch border-b">
        {steps.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-current={index === step ? "step" : undefined}
            onClick={() => {
              setStep(index);
              setStopped(true);
            }}
            className="relative min-h-12 flex-1 text-sm font-medium text-muted-foreground transition-colors -outline-offset-2 hover:text-foreground aria-[current=step]:text-foreground"
          >
            {item.label}
            {index === step && (
              // The bar's own animation drives the demo, so pausing one always pauses the other.
              // With reduced motion there is no animation, and the demo never advances by itself.
              <span
                key={stopped ? "stopped" : "playing"}
                aria-hidden="true"
                onAnimationEnd={() => setStep((current) => (current + 1) % steps.length)}
                className={cn("absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary", !stopped && "demo-progress")}
              />
            )}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setStopped((value) => !value)}
          aria-label={stopped ? "Play the demo" : "Pause the demo"}
          className="grid w-12 place-items-center border-l text-muted-foreground transition-colors -outline-offset-2 hover:text-foreground motion-reduce:hidden"
        >
          {stopped ? <PlayIcon className="size-4" /> : <PauseIcon className="size-4" />}
        </button>
      </div>

      <div aria-hidden="true" className="relative h-72 sm:h-64">
        <Stage active={step === 0}>
          <div className="flex items-center gap-2.5 rounded-lg border bg-background px-3.5 py-2.5 text-sm">
            <SearchIcon className="size-4 text-muted-foreground" />
            <span>react</span>
            <span className="-ml-1.5 h-4 w-px bg-primary motion-safe:animate-pulse" />
          </div>
          <ul className="mt-3 space-y-2">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                style={{ animationDelay: `${150 + index * 90}ms` }}
                className={cn(
                  "demo-line flex items-center justify-between gap-4 rounded-lg border px-3.5 py-2.5 sm:py-3",
                  index === 0 && "border-primary/50 bg-primary/5",
                )}
              >
                <span className="truncate text-sm font-medium">{project.title}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{project.meta}</span>
              </li>
            ))}
          </ul>
        </Stage>

        <Stage active={step === 1}>
          <div className="relative h-full overflow-hidden rounded-lg border">
            <Image
              src="/screenshots/prepflow-desktop.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="absolute right-8 bottom-0 h-[78%] w-[25%] overflow-hidden rounded-t-xl border border-b-0 border-foreground/20 shadow-xl shadow-black">
            <Image
              src="/screenshots/prepflow-mobile.webp"
              alt=""
              fill
              sizes="150px"
              className="object-cover object-top"
            />
          </div>
        </Stage>

        <Stage active={step === 2}>
          <ul className="grid grid-cols-3 gap-2">
            {launchOptions.map(({ icon: Icon, label }, index) => (
              <li
                key={label}
                className={cn(
                  "flex flex-col gap-2 rounded-lg border p-3 text-xs leading-4 sm:text-sm",
                  index === 0 ? "border-primary/50 bg-primary/5" : "text-muted-foreground",
                )}
              >
                <Icon className={cn("size-4", index === 0 && "text-primary")} />
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-3 rounded-lg border bg-background p-4 font-mono text-xs leading-6 sm:text-[0.8125rem]">
            <p className="demo-line truncate" style={{ animationDelay: "200ms" }}>
              <span className="text-primary">&gt;</span> code prepflow
            </p>
            {setupLines.map((line, index) => (
              <p
                key={line}
                className="demo-line flex items-center gap-2 text-muted-foreground"
                style={{ animationDelay: `${700 + index * 450}ms` }}
              >
                <CheckIcon className="size-3.5 text-live" />
                {line}
              </p>
            ))}
          </div>
        </Stage>
      </div>
      {/* Captions share one grid cell, so the longest one sets the height for every step. */}
      <div className="grid border-t px-5 py-3.5 text-sm text-muted-foreground">
        {steps.map((item, index) => (
          <p key={item.label} className={cn("col-start-1 row-start-1", index !== step && "invisible")}>
            {item.caption}
          </p>
        ))}
      </div>
    </section>
  );
}

/** Stages stay mounted so the frame never changes size; inactive ones are display:none to restart their animations. */
function Stage({ active, children }: { active: boolean; children: React.ReactNode }) {
  return <div className={cn("animate-rise absolute inset-0 p-5", !active && "hidden")}>{children}</div>;
}

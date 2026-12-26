"use client";

import { PauseIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const desktops = ["worklance", "prepflow", "yoyo", "bookflow"];
const phones = ["yoyo", "bookflow", "worklance", "prepflow"];

/** Real screens of the projects, drifting past at an angle. Decoration: each project is listed below it. */
export function ProjectWall() {
  const [paused, setPaused] = useState(false);
  return (
    <div data-paused={paused} className="wall">
      <div aria-hidden="true" className="wall-view">
        <div className="wall-plane">
          <Column names={desktops} device="desktop" />
          <Column names={phones} device="mobile" />
        </div>
      </div>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-5 bg-background! bottom-5 z-10 motion-reduce:hidden sm:right-8 sm:bottom-8"
        aria-label={paused ? "Play the moving screens" : "Pause the moving screens"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
      </Button>
    </div>
  );
}

function Column({ names, device }: { names: string[]; device: "desktop" | "mobile" }) {
  // The list appears three times, so the drift can start over without a visible jump.
  return (
    <div className="wall-column" data-device={device}>
      {[...names, ...names, ...names].map((name, index) => (
        <div key={index} className="wall-screen">
          <Image
            src={`/screenshots/${name}-${device}.webp`}
            alt=""
            fill
            loading="eager"
            sizes={device === "desktop" ? "(min-width: 1024px) 480px, 300px" : "(min-width: 1024px) 200px, 130px"}
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

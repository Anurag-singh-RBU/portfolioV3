"use client";

import { VerseText } from "@/components/verse-text";
import { heroConfig } from "@/config/hero";
import { siteConfig } from "@/config/site";
import { MOTION_EASE } from "@/lib/motion";
import { motion, type Variants } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Earth } from "trazo-stickers";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

// Keep blur on the text itself, so the banner and section shell stay sharp.
const textVariants: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(3px)",
    y: 8,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: MOTION_EASE,
      delay,
      opacity: { duration: 0.28, ease: MOTION_EASE, delay },
    },
  }),
};

const locationTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: siteConfig.personal.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function Hero() {
  const vibrateAudio = useRef<HTMLAudioElement>(null);
  const [isLocationTooltipOpen, setIsLocationTooltipOpen] = useState(false);
  const [locationTime, setLocationTime] = useState<string | null>(null);

  const [beforeHighlight, afterHighlight] = heroConfig.description.split(
    heroConfig.descriptionHighlight,
  );
  const headlineAfter = heroConfig.headlineAfter
    ? /^[.,!?;:]/.test(heroConfig.headlineAfter)
      ? heroConfig.headlineAfter
      : ` ${heroConfig.headlineAfter}`
    : "";

  useEffect(() => {
    if (!isLocationTooltipOpen) return;

    const updateLocationTime = () => {
      setLocationTime(locationTimeFormatter.format(new Date()));
    };

    updateLocationTime();
    const intervalId = window.setInterval(updateLocationTime, 1000);

    return () => window.clearInterval(intervalId);
  }, [isLocationTooltipOpen]);

  return (
    <motion.section
      className="relative z-20 space-y-4 px-6 mt-15"
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.5 }}
    >
      <span className="text-muted-foreground text-sm ml-0.5">Hola. This is me</span>
      <div className="flex flex-col items-start gap-2">
        <div className="w-full min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 max-sm:justify-between">
            <div className="flex min-w-0 items-center gap-1 text-xl  font-mono font-semibold tracking-wide sm:text-2xl">
              <VerseText
                text={heroConfig.greeting.toUpperCase()}
                className="font-serif"
                style={
                  {
                    "--vt-ink": "var(--foreground)",
                    "--vt-blend": "var(--verse-text-blend, multiply)",
                    "--vt-leading": "inherit",
                    wordSpacing: "6px",
                  } as CSSProperties
                }
              />
            </div>
          </div>

          <motion.h1
            data-reveal=""
            className="no-js-visible text-lg sm:text-sm md:text-lg font-semibold leading-[1.05] tracking-tight text-balance"
            variants={textVariants}
            custom={0.1}
          >
            <span className="whitespace-nowrap">
              {heroConfig.headlineBefore} {heroConfig.highlightedPhrases[0]}
            </span>{" "}
            <span className="whitespace-nowrap">
              {heroConfig.highlightedPhrases[1]}
            </span>
            {headlineAfter}
          </motion.h1>

          <motion.p
            data-reveal=""
            className="no-js-visible mt-2 text-sm text-muted-foreground max-sm:text-xs"
            variants={textVariants}
            custom={0.18}
          >
            {afterHighlight === undefined ? (
              heroConfig.description
            ) : (
              <>
                {beforeHighlight}
                <span className="underline decoration-border/50 underline-offset-4">
                  {heroConfig.descriptionHighlight}
                </span>
                {afterHighlight}
              </>
            )}
          </motion.p>

        </div>
      </div>

      <audio src="/vibration.mp3" ref={vibrateAudio} loop preload="none" />
    </motion.section>
  );
}

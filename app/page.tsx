"use client";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import PixelCanvas from "@/components/pixel-canvas";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "cn";
import Link from "next/link";

export default function Page() {
  const socials = [
    {
      name: "GitHub",
      username: "hasbisdqi",
      url: "https://github.com/hasbisdqi",
      icon: GitHubIcon,
    },
    {
      name: "LinkedIn",
      username: "Muhammad Hasbi Assidiqi",
      url: "https://linkedin.com/in/hasbisdqi",
      icon: LinkedInIcon,
    },
    {
      name: "X",
      username: "@rnghbt",
      url: "https://x.com/rnghbt",
      icon: XIcon,
    },
  ];
  return (
    <div className="min-h-svh">
      <section id="hero">
        <PixelCanvas
          src="/hero.png"
          scale={3}
        />
        <div className="flex py-4 px-4">
          <div>
            <span className="text-5xl font-semibold">Hi, I'm Hasbi</span>
            <br />
            <RotatingText />
          </div>
        </div>
      </section>
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <Separator />
      </div>
      <section id="social">
        <div className="px-4">
          <div className="flex gap-2 py-4">
            {socials.map(({ name, icon: Icon, username, url }) => (
              <Tooltip key={name}>
                <TooltipTrigger
                  render={
                    <Link
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "icon-sm" }),
                        "border"
                      )}
                    />
                  }
                >
                  <Icon />
                </TooltipTrigger>

                <TooltipContent>
                  <div className="flex items-center">
                    <Icon className="size-4 me-2" />
                    {username || name}
                  </div>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>
      </section>
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <Separator />
        <div className="h-6 bg-[repeating-linear-gradient(45deg,var(--color-muted),var(--color-muted)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px]"></div>
        <Separator />
      </div>
    </div>
  )
}

import { useEffect, useState } from "react";

const words = [
  "I eat rice.",
  "I own a macbook.",
  "I write some code.",
  "and break some code.",
  "I like rectangles.",
  "I move pixels.",
  "I encounter many errors.",
  "I have 32GB of RAM.",
  "Still loading...",
];

export function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-6 overflow-hidden">
      <div
        className="transition-transform duration-500 ease-in-out"
        style={{ transform: `translateY(-${index * 24}px)` }}
      >
        {words.map((word) => (
          <div
            key={word}
            className="h-6 flex items-center text-muted-foreground"
          >
            {word}
          </div>
        ))}
      </div>
    </div>
  );
}
"use client";

import Image from "next/image";
import { useRef } from "react";
import { Icon } from "@/components/icons";
import type { Testimonial } from "@/content/site";

export function StoryRail({ stories }: { stories: Testimonial[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    railRef.current?.scrollBy({
      left: direction * railRef.current.clientWidth * 0.74,
      behavior: "smooth",
    });
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  }

  return (
    <div className="story-rail-shell">
      <div
        className="story-rail"
        ref={railRef}
        tabIndex={0}
        aria-label="Sample customer stories"
        onKeyDown={handleKeyDown}
      >
        {stories.map((story) => (
          <article className="story-card" key={story.name}>
            <div className="story-image">
              <Image
                src={story.image}
                alt={story.alt}
                fill
                sizes="(max-width: 700px) 84vw, 30vw"
              />
            </div>
            <div className="story-copy">
              <blockquote>“{story.quote}”</blockquote>
              <div className="story-person">
                <span>{story.name.slice(0, 1)}</span>
                <p>
                  <strong>{story.name}</strong>
                  <small>{story.label}</small>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="rail-controls" aria-label="Customer story controls">
        <button
          className="icon-button focus-ring"
          type="button"
          aria-label="Previous stories"
          onClick={() => move(-1)}
        >
          <Icon className="arrow-back" name="arrow" />
        </button>
        <button
          className="icon-button focus-ring"
          type="button"
          aria-label="Next stories"
          onClick={() => move(1)}
        >
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}

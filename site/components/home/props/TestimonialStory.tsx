"use client";

import { X } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type Testimonial = {
  quote: string;
  highlight?: string;
  name: string;
  business: string;
  photo: string;
  photoPosition: string;
};

type Props = {
  items: Testimonial[];
  closeLabel: string;
};

/**
 * The whole testimonial of a polaroid (beat 6, Home copy v3): on the corkboard a quote shows its first lines only, so
 * a tap on the polaroid ("Baca cerita", `[data-story]`) opens it here in a modal dialog, outside the anchors (their
 * transform, fade and hiding don't reach it). Escape, the close button and a click beside the card close it, and the
 * focus goes back to the polaroid; scrolling on closes it too, since the camera then leaves the board.
 */
export function TestimonialStory({ items, closeLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selection, setSelection] = useState<{ story: Testimonial; trigger: HTMLElement } | null>(null);
  const it = selection?.story;

  // showModal moves focus immediately. The selected name must already be in the DOM.
  useLayoutEffect(() => {
    if (selection) dialog.current?.showModal();
  }, [selection]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-story]");
      if (!target) return;
      const story = items[Number(target.dataset.story)];
      if (!story) return;
      setSelection({ story, trigger: target });
    };
    const onScroll = () => {
      if (dialog.current?.open) dialog.current.close();
    };
    document.addEventListener("click", onClick);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <dialog
      ref={dialog}
      className="story-dialog"
      aria-labelledby="story-name"
      onClose={(e) => {
        // The native close event can arrive after focus moved or a new story opened.
        if (e.currentTarget.open) return;
        if (document.activeElement === document.body) selection?.trigger.focus({ preventScroll: true });
        setSelection(null);
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="story-card">
        <button type="button" className="story-close" onClick={() => dialog.current?.close()}>
          <X aria-hidden weight="bold" />
          <span className="sr-only">{closeLabel}</span>
        </button>
        <div className="story-head">
          {it ? (
            <div className="story-photo">
              <Image src={it.photo} alt="" fill unoptimized style={{ objectPosition: it.photoPosition }} />
            </div>
          ) : null}
          <p className="story-who">
            <span id="story-name" className="story-name">
              {it?.name}
            </span>
            <span className="story-biz">{it?.business}</span>
          </p>
        </div>
        <blockquote>
          <p>“{it?.quote}”</p>
        </blockquote>
      </div>
    </dialog>
  );
}

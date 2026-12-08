"use client";

import { useEffect, useRef } from "react";
import type { MuseumStage } from "@/world/museum";

type MuseumDebug = {
  stage: MuseumStage;
  firstError: { stage: MuseumStage; message: string } | null;
};

export function MuseumCanvas({ label }: { label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const hero = ref.current?.parentElement;
    const stage = hero?.querySelector<HTMLElement>(".mu-scene");
    if (!hero || !stage) return;
    const debugWindow = window as Window & { __museumDebug?: MuseumDebug };
    const debug = new URLSearchParams(location.search).has("debug3d");
    const trace: MuseumDebug = { stage: "canvas", firstError: null };
    const panel = debug ? document.createElement("pre") : null;
    if (panel) {
      panel.className = "mu-debug";
      hero.append(panel);
      debugWindow.__museumDebug = trace;
    }
    const report = (phase: MuseumStage, error?: unknown) => {
      if (!panel) return;
      if (error === undefined) trace.stage = phase;
      else
        trace.firstError ??= {
          stage: phase,
          message: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
        };
      const first = trace.firstError;
      panel.textContent = `Museum 3D · ${trace.stage}${first ? `\n${first.stage} · ${first.message}` : ""}`;
    };
    let phase: MuseumStage = "canvas";
    const advance = (next: MuseumStage) => {
      phase = next;
      report(next);
    };
    advance("canvas");

    // Next dapat menyimpan DOM rute tersembunyi. Masa hidup kanvas mengikuti efek aktifnya.
    const canvas = document.createElement("canvas");
    canvas.className = "museum-gl";
    canvas.setAttribute("aria-hidden", "true");
    // Pustaka dan Solusi juga menempatkan kanvas tetap langsung di body.
    document.body.append(canvas);
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const stop = () => {
      cancelled = true;
      dispose?.();
      dispose = undefined;
    };
    const fail = (error: unknown) => {
      if (cancelled) return;
      report(phase, error);
      stop();
    };
    const contextLost = () => fail(new Error("WebGL context lost"));
    // Beri hero HTML satu kesempatan tampil sebelum meminta modul 3D.
    const load = async () => {
      if (cancelled) return;
      advance("import");
      const world = await import("@/world/museum");
      if (cancelled) return;
      const font = getComputedStyle(stage).getPropertyValue("--font-mono").trim() || "monospace";
      advance("font");
      // Papan sudah punya tulisan monospace. Font dekoratif bisa menyusul setelah frame pertama.
      const loadSignFont = async () => {
        const faces = await document.fonts?.load(`900 112px ${font}`, `KREATEKNO ${label}`);
        if (faces?.length && !cancelled) mounted.drawSign(font);
      };
      const mounted = world.mountMuseum(canvas, stage, label, advance, report, fail);
      dispose = mounted.dispose;
      void loadSignFont().catch((error: unknown) => {
        if (!cancelled) report("font", error);
      });
    };
    let frame = requestAnimationFrame(() => {
      if (!cancelled) frame = requestAnimationFrame(() => void load().catch(fail));
    });
    canvas.addEventListener("webglcontextlost", contextLost);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", contextLost);
      stop();
      canvas.remove();
      panel?.remove();
      if (debugWindow.__museumDebug === trace) delete debugWindow.__museumDebug;
    };
  }, [label]);
  return <span className="contents" aria-hidden ref={ref} />;
}

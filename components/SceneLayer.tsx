"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { hasWebGL } from "@/lib/gl";
import { setReady } from "@/lib/state";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

export default function SceneLayer({ started }: { started: boolean }) {
  const [mode, setMode] = useState<"checking" | "ok" | "none">("checking");
  useEffect(() => { setMode(hasWebGL() ? "ok" : "none"); }, []);
  useEffect(() => { if (mode === "none") setReady(); }, [mode]);

  return (
    <div className="fixed inset-0 z-0 bg-ink" aria-hidden={mode !== "none"}>
      {mode === "ok" && <Scene started={started} onLost={() => setMode("none")} />}
      {mode === "none" && (
        <div className="absolute inset-0 fallback-stage">
          <p role="status" className="absolute bottom-4 right-4 label !text-stone max-w-xs text-right">
            3D scene unavailable on this device — showing the lightweight version.
          </p>
        </div>
      )}
      {/* readability vignettes */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(17,17,17,0.7),transparent_18%,transparent_78%,rgba(17,17,17,0.75))]" />
      <div className="pointer-events-none absolute inset-0 hidden md:block bg-[radial-gradient(120%_90%_at_50%_45%,transparent_55%,rgba(17,17,17,0.55))]" />
    </div>
  );
}

"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { hasWebGL } from "@/lib/gl";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

export default function SceneLayer() {
  const [mode, setMode] = useState<"checking" | "ok" | "none">("checking");
  useEffect(() => { setMode(hasWebGL() ? "ok" : "none"); }, []);

  return (
    <div className="fixed inset-0 z-0 bg-ink" aria-hidden={mode !== "none"}>
      {mode === "ok" && <Scene onLost={() => setMode("none")} />}
      {mode === "none" && (
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_40%,rgba(214,168,95,0.16),transparent_70%)]">
          <p role="status" className="absolute bottom-4 right-4 label !text-stone max-w-xs text-right">
            3D scene unavailable on this device — showing the lightweight version.
          </p>
        </div>
      )}
      {/* readability vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(17,17,17,0.55),transparent_25%,transparent_70%,rgba(17,17,17,0.6))]" />
    </div>
  );
}

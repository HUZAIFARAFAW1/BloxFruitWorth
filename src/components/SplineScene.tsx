"use client";

import { useEffect, useRef, useState } from "react";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace React {
    // eslint-disable-next-line @typescript-eslint/no-namespace
    namespace JSX {
      interface IntrinsicElements {
        "spline-viewer": React.DetailedHTMLProps<
          React.HTMLAttributes<HTMLElement>,
          HTMLElement
        > & {
          url?: string;
          background?: string;
          "loading-anim-type"?: string;
          "hide-cursor"?: string;
          "hide-branding"?: string;
          "shadow-dom"?: string;
        };
      }
    }
  }
}

const VIEWER_SCRIPT = "https://unpkg.com/@splinetool/viewer@latest/build/spline-viewer.js";

export default function SplineScene({
  url = "https://prod.spline.design/UWoeqiir20o49Dah/scene.splinecode",
  className = "",
  ariaLabel = "Interactive 3D scene",
}: {
  url?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const [scriptReady, setScriptReady] = useState(
    () => typeof customElements !== "undefined" && Boolean(customElements.get("spline-viewer"))
  );
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const viewerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (scriptReady) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = VIEWER_SCRIPT;
    script.async = true;
    script.onload = () => setScriptReady(true);
    script.onerror = () => setFailed(true);
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!scriptReady) return;
    const viewer = viewerRef.current;
    if (!viewer) return;
    const onLoad = () => setLoaded(true);
    viewer.addEventListener("load", onLoad);
    return () => viewer.removeEventListener("load", onLoad);
  }, [scriptReady]);

  return (
    <div className={`relative h-full w-full ${className}`} role="group" aria-label={ariaLabel}>
      {(!loaded || failed) && (
        <div className="absolute inset-0 z-0 flex items-center justify-center" aria-hidden="true">
          {failed ? (
            <img src="/hero-bg.png" alt="" className="w-2/3 h-2/3 object-contain animate-pulse-glow drop-shadow-[0_0_60px_rgba(255,215,0,0.35)]" />
          ) : (
            <div className="w-14 h-14 rounded-full border-2 border-white/10 border-t-primary-container animate-spin" />
          )}
        </div>
      )}
      {scriptReady && (
        <spline-viewer
          ref={viewerRef}
          url={url}
          background="transparent"
          loading-anim-type="none"
          hide-cursor="true"
          hide-branding="true"
          className="absolute inset-0 z-10 h-full w-full"
        />
      )}
    </div>
  );
}

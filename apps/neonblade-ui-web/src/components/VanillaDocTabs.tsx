"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import markup from "react-syntax-highlighter/dist/cjs/languages/prism/markup";
import javascript from "react-syntax-highlighter/dist/cjs/languages/prism/javascript";
import css from "react-syntax-highlighter/dist/cjs/languages/prism/css";
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { CopyButton } from "@/components/CopyButton";

SyntaxHighlighter.registerLanguage("markup", markup);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("css", css);

interface VanillaDocTabsProps {
  html: string;
  css: string;
  js?: string;
  usage: string;
  previewDocument: string;
  previewHeight?: number;
  component?: string;
  /** Remove the default top padding when placed under a parent tab bar. */
  flush?: boolean;
}

const CODE_STYLE = {
  margin: 0,
  padding: "1.5rem",
  background: "#0a0a0a",
  border: "1px solid rgba(255, 255, 255, 0.1)",
};

const CODE_CLASS =
  "text-sm font-mono max-h-[600px] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] custom-scrollbar";

function SourceBlock({
  label,
  code,
  language,
  accent,
}: {
  label: string;
  code: string;
  language: string;
  accent: string;
}) {
  return (
    <div className="relative group animate-in fade-in duration-300">
      <h3
        className="text-white/70 font-orbitron mb-2 text-sm uppercase tracking-widest pl-2 border-l-2"
        style={{ borderColor: accent }}
      >
        {label}
      </h3>
      <div className="absolute top-10 right-4 z-10">
        <CopyButton text={code} />
      </div>
      <SyntaxHighlighter
        language={language}
        style={vscDarkPlus}
        customStyle={CODE_STYLE}
        className={CODE_CLASS}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

export default function VanillaDocTabs({
  html,
  css,
  js,
  usage,
  previewDocument,
  previewHeight = 520,
  component = "",
  flush = false,
}: VanillaDocTabsProps) {
  const [activeTab, setActiveTab] = useState<"preview" | "usage" | "source">(
    "preview",
  );
  const [frameHeight, setFrameHeight] = useState(previewHeight);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const hasJs = Boolean(js && js.trim());

  const requestHeight = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      { type: "vanilla-preview-request-height" },
      "*",
    );
  }, []);

  // The iframe may finish loading before React hydrates, so its initial
  // height message can be missed. Keep asking until the preview responds.
  useEffect(() => {
    if (activeTab !== "preview") return;

    requestHeight();
    let attempts = 0;
    const interval = window.setInterval(() => {
      attempts += 1;
      requestHeight();
      if (attempts >= 20) window.clearInterval(interval);
    }, 250);

    return () => window.clearInterval(interval);
  }, [activeTab, requestHeight]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;

      const data = event.data as
        | { type?: string; height?: number }
        | null
        | undefined;

      if (
        data?.type !== "vanilla-preview-height" ||
        typeof data.height !== "number"
      ) {
        return;
      }

      setFrameHeight(Math.min(Math.max(Math.round(data.height), 320), 4000));
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div className={`space-y-4 ${flush ? "" : "pt-6"}`}>
      <div className="flex border-b border-white/10 w-full overflow-x-auto custom-scrollbar">
        <button
          onClick={() => setActiveTab("preview")}
          className={`px-6 py-3 font-orbitron text-sm transition-colors border-b-2 whitespace-nowrap ${activeTab === "preview" ? "text-[#00f3ff] border-[#00f3ff]" : "text-white/60 border-transparent hover:text-white hover:border-white/20"}`}
        >
          Preview
        </button>
        <button
          onClick={() => setActiveTab("usage")}
          className={`px-6 py-3 font-orbitron text-sm transition-colors border-b-2 whitespace-nowrap ${activeTab === "usage" ? "text-[#00f3ff] border-[#00f3ff]" : "text-white/60 border-transparent hover:text-white hover:border-white/20"}`}
        >
          Usage
        </button>
        <button
          onClick={() => setActiveTab("source")}
          className={`px-6 py-3 font-orbitron text-sm transition-colors border-b-2 whitespace-nowrap ${activeTab === "source" ? "text-[#00f3ff] border-[#00f3ff]" : "text-white/60 border-transparent hover:text-white hover:border-white/20"}`}
        >
          Source Code
        </button>
      </div>

      <div className="relative mt-6 min-h-[400px]">
        {activeTab === "preview" && (
          <div className="animate-in fade-in duration-300 overflow-hidden border border-white/10 bg-[#050505]">
            <iframe
              ref={iframeRef}
              onLoad={requestHeight}
              title={`${component || "Component"} HTML/CSS preview`}
              srcDoc={previewDocument}
              sandbox="allow-scripts"
              className="block w-full border-0 bg-[#050505]"
              style={{ height: frameHeight }}
            />
          </div>
        )}

        {activeTab === "usage" && (
          <div className="relative group animate-in fade-in duration-300">
            <div className="absolute top-4 right-4 z-10">
              <CopyButton text={usage} />
            </div>
            <SyntaxHighlighter
              language="markup"
              style={vscDarkPlus}
              customStyle={CODE_STYLE}
              className={CODE_CLASS}
            >
              {usage}
            </SyntaxHighlighter>
          </div>
        )}

        {activeTab === "source" && (
          <div className="space-y-6">
            <SourceBlock
              label="component.html"
              code={html}
              language="markup"
              accent="#00f3ff"
            />
            <SourceBlock
              label="component.css"
              code={css}
              language="css"
              accent="#ff00ff"
            />
            {hasJs && (
              <SourceBlock
                label="component.js"
                code={js ?? ""}
                language="javascript"
                accent="#39ff14"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

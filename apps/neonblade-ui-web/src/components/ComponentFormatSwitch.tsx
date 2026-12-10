"use client";

import { usePathname, useRouter } from "next/navigation";

interface ComponentFormatSwitchProps {
  current: "react" | "vanilla";
  hasVanilla: boolean;
}

const OPTIONS = [
  { value: "react", label: "React" },
  { value: "vanilla", label: "HTML / CSS" },
] as const;

export default function ComponentFormatSwitch({
  current,
  hasVanilla,
}: ComponentFormatSwitchProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (!hasVanilla) return null;

  const selectFormat = (format: (typeof OPTIONS)[number]["value"]) => {
    if (format === current) return;

    const params = new URLSearchParams(window.location.search);
    if (format === "vanilla") {
      params.set("format", "vanilla");
    } else {
      params.delete("format");
    }

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  return (
    <div className="flex w-full items-end border-b border-white/10 bg-white/[0.02] px-2">
      <div
        className="flex items-end"
        role="group"
        aria-label="Component format"
      >
        {OPTIONS.map((option) => {
          const active = option.value === current;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => selectFormat(option.value)}
              aria-pressed={active}
              className={`relative -mb-px whitespace-nowrap border-b-2 px-5 py-3 font-orbitron text-xs font-bold uppercase tracking-[0.18em] transition-colors ${
                active
                  ? "border-[#00f3ff] text-[#00f3ff]"
                  : "border-transparent text-white/40 hover:text-white/80"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

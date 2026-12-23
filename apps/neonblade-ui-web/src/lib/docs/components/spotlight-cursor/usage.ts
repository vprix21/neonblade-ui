const usage = `import { useRef } from "react";
import { SpotlightCursor } from "@/lib/components/ui/cursors/SpotlightCursor";

export default function Page() {
  const panelRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <main>
        {/* Any element marked data-spotlight-target lights up inside the beam */}
        <section data-spotlight-target className="border border-white/10 p-6">
          <h2>System status</h2>
          <p>Move the beam closer — this panel lights up inside the spotlight.</p>
        </section>

        <button data-spotlight-target>Initialize</button>

        {/* Contained mode: the spotlight only exists inside this panel */}
        <div
          ref={panelRef}
          className="relative h-96 overflow-hidden border border-white/10"
        >
          <div data-spotlight-target className="m-6 border border-white/10 p-4">
            Hover this panel
          </div>

          <SpotlightCursor
            containerRef={panelRef}
            color="pink"
            radius={520}
            intensity={0.34}
            fade={72}
            targetGlowSize={36}
          />
        </div>
      </main>

      {/* Global mode: render once near your root layout.
          This is the literal CSS gradient equivalent:
          radial-gradient(620px circle at var(--mx) var(--my), var(--spotlight), transparent 68%) */}
      <SpotlightCursor
        color="cyan"
        radius={620}
        intensity={0.3}
        fade={68}
        blendMode="screen"
        smoothing={0.12}
      />
    </>
  );
}

/* Lit targets receive data-spotlight-active and CSS variables:
   --spotlight-x, --spotlight-y   pointer position inside the target (px)
   --spotlight-radius             spotlight circle radius (px)
   --spotlight-color              resolved accent color
   --spotlight-proximity          0–1 light strength for custom effects

   Example custom target:
   [data-spotlight-active] {
     background-image: radial-gradient(
       circle var(--spotlight-radius) at var(--spotlight-x) var(--spotlight-y),
       color-mix(in srgb, var(--spotlight-color) 30%, transparent),
       transparent 68%
     );
   }
*/`;

export default usage;

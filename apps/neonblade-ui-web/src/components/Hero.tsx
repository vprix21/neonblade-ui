import Link from "next/link";
import CornerCutButton from "@/lib/components/ui/buttons/CornerCutButton";
import { AnnouncementBanner } from "./AnnouncementBanner";
import { NeonTide } from "@/lib/components/ui/backgrounds/NeonTide";
import { NeonCascade } from "@/lib/components/ui/backgrounds/NeonCascade";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col pt-20 sm:pt-24">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <NeonCascade
          color="#00f3ff"
          tipColor="#fb2bff"
          bgColor="#050505"
          lineWidth={0.2}
          span={30}
          lineHeight={20}
          sway={0}
          lineCount={64}
          swayFrequency={0.6}
          swaySpeed={0.35}
          curveHeight={0.5}
          curveAmount={5}
          flowLength={0.35}
          flowDensity={1.2}
          flowSpeed={0.3}
          curvePower={1}
          flow
          glow={1.6}
          opacity={17}
          cameraDistance={16}
          cameraFov={50}
          parallax
          parallaxStrength={1}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 pointer-events-none">
        <div className="container mx-auto max-w-7xl flex flex-col items-center text-center">
          <AnnouncementBanner />

          <h1 className="hero-title font-bold font-orbitron tracking-tighter mb-4 sm:mb-6 max-w-4xl text-balance">
            Build futuristic interfaces with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]">
              NeonBlade UI
            </span>
          </h1>

          <p className="text-base sm:text-base md:text-lg lg:text-xl text-white/80 max-w-2xl mb-8 sm:mb-12 font-light">
            Not your typical UI library. NeonBlade delivers{" "}
            <span className="font-semibold">free & open-source</span> futuristic
            React components with neon aesthetics, sharp edges, and total design
            control.
          </p>

          <div className="flex items-center pointer-events-auto">
            <Link href="/components">
              <CornerCutButton color="cyan" hoverEffect="shift" showArrow>
                Explore Components
              </CornerCutButton>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

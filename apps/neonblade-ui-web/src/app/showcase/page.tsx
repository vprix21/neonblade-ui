import Link from "next/link";
import type { Metadata } from "next";

import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { ShowcaseCard } from "../../components/ShowcaseCard";

import { Badge } from "../../lib/components/ui/elements/Badge";
import { CornerCutButton } from "../../lib/components/ui/buttons/CornerCutButton";
import Hexagons from "../../lib/components/ui/backgrounds/Hexagons";
import { getApprovedShowcaseProjects } from "../../lib/showcase-server";

export const metadata: Metadata = {
  title: "Showcase — NeonBlade UI",
  description:
    "Explore approved projects built with NeonBlade UI and submit your own creation for a chance to be featured.",
};

export const dynamic = "force-dynamic";

export default async function ShowcasePage() {
  const projects = await getApprovedShowcaseProjects();

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-black text-white selection:bg-[#00f3ff] selection:text-black">
      <Navbar />
      <div className="relative">
        <Hexagons
          overlay
          hoverEffect={false}
          hexBorderColor="#171717"
          hexColor="transparent"
          beamEffect
          beamColor="#782076"
          beamSpeed={1}
        />

        {/* Top */}
        <section className="relative px-6 pb-10 pt-32">
          <div className="relative z-10 mx-auto w-full max-w-6xl">
            {/* <Badge shape="corner-cut" color="cyan" dot="flicker">
              Community
            </Badge> */}
            <h1 className="mt-4 font-orbitron text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Showcase
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/65 sm:text-lg">
              Real projects built with NeonBlade UI. Browse what others have
              built and submit your own.
            </p>
          </div>
        </section>

        {/* Approved projects */}
        <section className="relative z-10 px-6 pb-20">
          <div className="mx-auto w-full max-w-6xl">
            {projects.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <ShowcaseCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 rounded border border-white/10 bg-white/[0.02] px-6 py-16 text-center">
                <p className="font-orbitron text-sm font-semibold uppercase tracking-[0.18em] text-white/70">
                  No projects yet
                </p>
                <p className="max-w-sm text-sm text-white/50">
                  Be the first to showcase something built with NeonBlade UI.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative z-10 border-t border-white/10 px-6 py-20">
          <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
            <p className="max-w-2xl text-white/95 font-orbitron font-semibold text-xl leading-snug tracking-tight sm:text-2xl">
              Built something using{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]">
                NeonBlade UI
              </span>{" "}
              ?{" "}
              <span className="text-white/95 font-semibold">
                Submit your project for a chance to be featured.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/showcase/submit">
                <CornerCutButton
                  variant="solid"
                  color="cyan"
                  showArrow={true}
                  hoverEffect="shift"
                >
                  Submit Project
                </CornerCutButton>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}

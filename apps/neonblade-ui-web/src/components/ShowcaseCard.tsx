"use client";

import Image from "next/image";

import { Badge } from "@/lib/components/ui/elements/Badge";
import CornerCutButton from "@/lib/components/ui/buttons/CornerCutButton";
import { NeonGlowCornerCutCard } from "@/lib/components/ui/cards/NeonGlowCornerCutCard";
import { componentLabel, type ShowcaseProject } from "@/lib/showcase";

const MAX_VISIBLE_BADGES = 4;

export function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  const visibleComponents = project.components.slice(0, MAX_VISIBLE_BADGES);
  const hiddenCount = project.components.length - visibleComponents.length;

  return (
    <NeonGlowCornerCutCard
      size="sm"
      colorA="cyan"
      colorB="pink"
      hoverEffect="gradient"
      glowIntensity="low"
      bgColor="#050505"
      className="h-full"
    >
      {project.coverImage && (
        <div className="relative -mx-5 -mt-5 aspect-[16/10] overflow-hidden border-b border-white/10">
          <Image
            src={project.coverImage}
            alt={`${project.projectName} cover`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px"
            quality={90}
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="truncate font-orbitron text-base font-bold leading-tight text-white sm:text-lg">
          {project.projectName}
        </h3>
        <p className="mt-1 truncate text-[9px] font-orbitron uppercase tracking-[0.18em] text-white/70">
          {project.displayName || "NeonBlade UI community"}
        </p>

        {project.description && (
          <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-white/60">
            {project.description}
          </p>
        )}

        {visibleComponents.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {visibleComponents.map((component) => (
              <Badge key={component} color="cyan" variant="ghost" size="xs">
                {componentLabel(component)}
              </Badge>
            ))}
            {hiddenCount > 0 && (
              <Badge color="pink" variant="ghost" size="xs">
                +{hiddenCount}
              </Badge>
            )}
          </div>
        )}

        <div className="mt-auto pt-4">
          <CornerCutButton
            size="xs"
            variant="solid"
            color="cyan"
            corner="bottom-right"
            cornerSize={10}
            hoverEffect="shift"
            glowIntensity="low"
            showArrow={true}
            onClick={() =>
              window.open(project.projectLink, "_blank", "noopener,noreferrer")
            }
          >
            Visit Project
          </CornerCutButton>
        </div>
      </div>
    </NeonGlowCornerCutCard>
  );
}

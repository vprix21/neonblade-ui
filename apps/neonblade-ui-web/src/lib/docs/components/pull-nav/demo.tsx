import { FileText, Home, Info, Mail, Zap } from "lucide-react";
import { PullNav } from "../../../components/ui/navbars/PullNav";

export default function PullNavDemo() {
  return (
    <div className="flex flex-col gap-10 w-full p-6">
      {/* Hover · smooth */}
      <div className="space-y-2">
        <p className="text-xs font-orbitron text-white/65 uppercase tracking-widest">
          Cyan · Branded · Smooth · Hover
        </p>
        <div className="relative h-[400px] overflow-hidden border border-white/10 bg-[#05060c]">
          <PullNav
            position="absolute"
            color="cyan"
            width={340}
            glowIntensity="medium"
            siteName="NeonBlade"
            pullerHeight={20}
            cornerSize={30}
            logo={<Zap size={14} />}
            items={[
              { label: "Home", href: "#", active: true },
              { label: "Components", href: "#" },
              { label: "Docs", href: "#" },
              { label: "Contact", href: "#" },
            ]}
          />
          <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 pointer-events-none select-none">
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-white/25">
              Hover the puller
            </span>
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-cyan-300/40">
              ↓ pull down
            </span>
          </div>
        </div>
      </div>

      {/* Logo-only · the mark already contains the wordmark */}
      <div className="space-y-2">
        <p className="text-xs font-orbitron text-white/65 uppercase tracking-widest">
          Logo-only · Combined Mark · Hover
        </p>
        <div className="relative h-[400px] overflow-hidden border border-white/10 bg-[#05060c]">
          <PullNav
            position="absolute"
            color="cyan"
            width={340}
            brandHeight={30}
            pullerHeight={20}
            cornerSize={30}
            logo={
              <span className="inline-flex items-center gap-2 whitespace-nowrap px-1 text-[13px] font-black uppercase tracking-[0.2em] text-white">
                <Zap size={16} className="text-cyan-300" />
                NeonBlade
              </span>
            }
            items={[
              { label: "Home", href: "#", active: true },
              { label: "Components", href: "#" },
              { label: "Docs", href: "#" },
              { label: "Contact", href: "#" },
            ]}
          />
          <div className="absolute inset-x-0 bottom-8 text-center pointer-events-none select-none">
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-white/25">
              Only logo is passed — no siteName
            </span>
          </div>
        </div>
      </div>

      {/* Click · spring · icons */}
      <div className="space-y-2">
        <p className="text-xs font-orbitron text-white/65 uppercase tracking-widest">
          Pink · Spring · Click · Icons (open preview)
        </p>
        <div className="relative h-[400px] overflow-hidden border border-white/10 bg-[#0a0510]">
          <PullNav
            position="absolute"
            color="pink"
            trigger="click"
            animation="spring"
            duration={520}
            closeDuration={260}
            width={340}
            cornerSize={24}
            defaultOpen
            items={[
              { label: "Home", href: "#", icon: <Home size={14} /> },
              { label: "About", href: "#", icon: <Info size={14} /> },
              { label: "Contact", href: "#", icon: <Mail size={14} /> },
              { label: "Docs", href: "#", icon: <FileText size={14} /> },
            ]}
          />
          <div className="absolute inset-x-0 bottom-8 text-center pointer-events-none select-none">
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-white/25">
              Click the puller to open / close
            </span>
          </div>
        </div>
      </div>

      {/* Compact · snap · badges */}
      <div className="space-y-2">
        <p className="text-xs font-orbitron text-white/65 uppercase tracking-widest">
          Green · Snap · Compact · Badges
        </p>
        <div className="relative h-[400px] overflow-hidden border border-white/10 bg-[#04090a]">
          <PullNav
            position="absolute"
            color="green"
            trigger="click"
            animation="snap"
            duration={260}
            closeDuration={200}
            width={280}
            pullerHeight={38}
            itemHeight={44}
            cornerSize={12}
            dashWidth={34}
            glowIntensity="high"
            bgColor="rgba(3, 10, 8, 0.94)"
            items={[
              { label: "Home", href: "#" },
              { label: "Components", href: "#", badge: "24" },
              { label: "Docs", href: "#", badge: "NEW" },
              { label: "Contact", href: "#" },
            ]}
          />
          <div className="absolute inset-x-0 bottom-8 text-center pointer-events-none select-none">
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-white/25">
              Compact size presets
            </span>
          </div>
        </div>
      </div>
      {/* Transparent · glass */}
      <div className="space-y-2">
        <p className="text-xs font-orbitron text-white/65 uppercase tracking-widest">
          Transparent · Glass · Hover
        </p>
        <div className="relative h-[400px] overflow-hidden border border-white/10 bg-[#05060c]">
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(0,243,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,243,255,0.07) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center pt-20 pointer-events-none select-none">
            <span className="font-orbitron text-3xl font-black uppercase tracking-[0.15em] text-white/[0.05]">
              Content behind
            </span>
          </div>
          <PullNav
            position="absolute"
            transparent
            color="cyan"
            pullerHeight={20}
            cornerSize={30}
            glowIntensity="high"
            width={340}
            siteName="NeonBlade"
            logo={<Zap size={14} />}
            items={[
              { label: "Home", href: "#", active: true },
              { label: "Components", href: "#" },
              { label: "Docs", href: "#" },
              { label: "Contact", href: "#" },
            ]}
          />
          <div className="absolute inset-x-0 bottom-8 text-center pointer-events-none select-none">
            <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-white/25">
              Transparent surface · borders + glow remain
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

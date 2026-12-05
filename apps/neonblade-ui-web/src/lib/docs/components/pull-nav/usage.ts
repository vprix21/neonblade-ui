const usage = `import { PullNav } from "@/lib/components/ui/navbars/PullNav";

export default function App() {
  return (
    <>
      {/* ── Default: fixed, cyan, hover-triggered, smooth pull ── */}
      {/* width is a max — the nav shrinks to fit narrow screens. */}
      <PullNav
        color="cyan"
        siteName="NeonBlade"
        logo={<Logo />}
        items={[
          { label: "Home", href: "/", active: true },
          { label: "Components", href: "/components" },
          { label: "Docs", href: "/docs" },
          { label: "Contact", href: "/contact" },
        ]}
      />

      {/* ── Fully custom brand node (logo + wordmark) ── */}
      <PullNav
        color="pink"
        brand={
          <span className="brand">
            <Logo />
            <b>NeonBlade</b>
            <small>UI</small>
          </span>
        }
        items={[
          { label: "Home", href: "/" },
          { label: "Docs", href: "/docs" },
        ]}
      />

      {/* ── Logo-only: one image that already includes the wordmark ── */}
      <PullNav
        color="cyan"
        logo={<img src="/brand-logo.svg" alt="NeonBlade" />}
        brandHeight={28}
        items={[
          { label: "Home", href: "/", active: true },
          { label: "Docs", href: "/docs" },
        ]}
      />

      {/* ── Pink, click-triggered, spring motion, icons ── */}
      <PullNav
        color="pink"
        iconColor="#ffd6ff"
        trigger="click"
        animation="spring"
        duration={520}
        closeDuration={260}
        cornerSize={24}
        items={[
          { label: "Home", href: "/", icon: <HomeIcon /> },
          { label: "About", href: "/about", icon: <InfoIcon />, iconColor: "#39ff14" },
          { label: "Contact", href: "/contact", icon: <MailIcon /> },
        ]}
      />

      {/* ── Compact green variant with badges ── */}
      <PullNav
        color="green"
        width={280}
        pullerHeight={38}
        itemHeight={44}
        cornerSize={12}
        dashWidth={34}
        glowIntensity="high"
        bgColor="rgba(3, 10, 8, 0.94)"
        items={[
          { label: "Home", href: "/" },
          { label: "Components", href: "/components", badge: "24" },
          { label: "Docs", href: "/docs", badge: "NEW" },
        ]}
      />

      {/* ── Transparent surface: page content shows through ── */}
      <PullNav
        transparent
        color="cyan"
        glowIntensity="high"
        items={[
          { label: "Home", href: "/", active: true },
          { label: "Docs", href: "/docs" },
        ]}
      />
    </>
  );
}`;

export default usage;

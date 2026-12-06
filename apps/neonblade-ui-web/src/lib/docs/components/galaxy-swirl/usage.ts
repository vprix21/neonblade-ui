const usage = `import { GalaxySwirl } from "@/lib/components/ui/backgrounds/GalaxySwirl";

export default function App() {
  return (
    <div className="relative w-screen h-screen">
      <GalaxySwirl
        coreColor="#fff3cf"
        armColor="#7dd3ff"
        accentColor="#d59bff"
        particleCount={6000}
        armCount={4}
        tilt={35}
        glow={1.4}
        autoRotate
      />
      {/* your content on top */}
    </div>
  );
}`;

export default usage;

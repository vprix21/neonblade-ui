import { GalaxySwirl } from "../../../components/ui/backgrounds/GalaxySwirl";

export default function GalaxySwirlDemo() {
  return (
    <div className="absolute inset-0 min-h-[400px]">
      <GalaxySwirl
        coreColor="#fff3cf"
        armColor="#7dd3ff"
        accentColor="#d59bff"
        particleCount={5000}
        armCount={4}
        tilt={38}
        glow={1.8}
      />

      {/* hero overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 pointer-events-none select-none z-10">
        <h2
          className="font-orbitron font-black uppercase leading-none tracking-tight text-center"
          style={{
            fontSize: "clamp(1.8rem, 5vw, 3.5rem)",
            color: "#ffffff",
            textShadow:
              "0 0 20px #7dd3ffcc, 0 0 50px #d59bff66, 0 0 90px #fff3cf33",
          }}
        >
          Galaxy
          <br />
          Swirl
        </h2>
      </div>
    </div>
  );
}

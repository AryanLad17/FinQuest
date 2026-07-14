import { useEffect, useRef } from "react";

/* ──────────────────────────────────────────────────────────
   SplineScene — CSS / Canvas animated backgrounds
   No external CDN or binary scene files required.
   variant: "hero" | "coins" | "globe"
   ────────────────────────────────────────────────────────── */

function HeroScene({ className }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Deep-space gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F] via-[#10102A] to-[#0A0A0F]" />
      {/* Large central orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-72 h-72 rounded-full bg-gradient-radial from-vault-gold/30 via-vault-gold/5 to-transparent blur-3xl animate-pulse" />
        <div className="absolute w-48 h-48 rounded-full bg-gradient-radial from-vault-teal/20 to-transparent blur-2xl"
             style={{ animation: "orbPulse 4s ease-in-out infinite alternate" }} />
      </div>
      {/* Orbiting currency symbols */}
      {["₹","$","€","£","¥"].map((sym, i) => (
        <div
          key={sym}
          className="absolute text-vault-gold/40 font-bold select-none"
          style={{
            fontSize: `${1.2 + (i % 3) * 0.5}rem`,
            top: `${20 + Math.sin((i / 5) * Math.PI * 2) * 35}%`,
            left: `${50 + Math.cos((i / 5) * Math.PI * 2) * 38}%`,
            animation: `orbit${i} ${6 + i * 1.5}s linear infinite`,
            animationDelay: `${-i * 1.2}s`,
          }}
        >
          {sym}
        </div>
      ))}
      {/* Star particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.1,
            animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes orbPulse { 0%{transform:scale(1) rotate(0deg);} 100%{transform:scale(1.3) rotate(30deg);} }
        @keyframes twinkle { 0%,100%{opacity:0.1;} 50%{opacity:0.8;} }
        ${[0,1,2,3,4].map(i => `
          @keyframes orbit${i} {
            from { transform: rotate(${i*72}deg) translateX(${80+i*15}px) rotate(-${i*72}deg); }
            to   { transform: rotate(${i*72+360}deg) translateX(${80+i*15}px) rotate(-${i*72+360}deg); }
          }
        `).join("")}
      `}</style>
    </div>
  );
}

function CoinsScene({ className }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-indigo-950 to-purple-900" />
      {/* Stacked coins */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[0,1,2,3].map(i => (
          <div
            key={i}
            className="absolute rounded-full border-4 border-yellow-400/60"
            style={{
              width: `${120 - i * 8}px`,
              height: `${32 - i * 4}px`,
              bottom: `${30 + i * 20}%`,
              background: `linear-gradient(135deg, #FFE14D ${40 - i*5}%, #D4A00E)`,
              boxShadow: `0 4px 20px rgba(255,225,77,0.4)`,
              animation: `coinFloat 3s ease-in-out infinite`,
              animationDelay: `${i * 0.3}s`,
            }}
          />
        ))}
      </div>
      {/* Floating mini coins */}
      {["🪙","💰","✨","⭐","🌟"].map((em, i) => (
        <div
          key={em}
          className="absolute text-2xl select-none"
          style={{
            top: `${10 + i * 18}%`,
            left: `${5 + i * 19}%`,
            animation: `floatRand${i} ${2+i}s ease-in-out infinite alternate`,
          }}
        >
          {em}
        </div>
      ))}
      <style>{`
        @keyframes coinFloat { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }
        ${[0,1,2,3,4].map(i=>`
          @keyframes floatRand${i} {
            from{transform:translateY(0) rotate(-5deg);}
            to{transform:translateY(-${16+i*4}px) rotate(5deg);}
          }
        `).join("")}
      `}</style>
    </div>
  );
}

function GlobeScene({ className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let angle = 0;
    let raf;

    const draw = () => {
      const W = canvas.width = canvas.offsetWidth;
      const H = canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2;
      const R = Math.min(W, H) * 0.36;

      // Globe glow
      const grd = ctx.createRadialGradient(cx, cy, R * 0.3, cx, cy, R * 1.2);
      grd.addColorStop(0, "rgba(100,255,218,0.08)");
      grd.addColorStop(1, "transparent");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, H);

      // Latitude lines
      ctx.strokeStyle = "rgba(100,255,218,0.15)";
      ctx.lineWidth = 0.8;
      for (let lat = -75; lat <= 75; lat += 25) {
        const r = R * Math.cos((lat * Math.PI) / 180);
        const y = cy + R * Math.sin((lat * Math.PI) / 180);
        if (r < 2) continue;
        ctx.beginPath();
        ctx.ellipse(cx, y, r, r * 0.18, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Longitude lines (rotating)
      for (let lng = 0; lng < 180; lng += 30) {
        const phase = ((lng + angle) * Math.PI) / 180;
        ctx.strokeStyle = `rgba(232,197,71,${0.05 + 0.1 * Math.abs(Math.cos(phase))})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * Math.abs(Math.cos(phase)), R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Outer ring
      ctx.strokeStyle = "rgba(100,255,218,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Glowing nodes
      const nodes = [
        { lng: 30, lat: 20 }, { lng: 80, lat: -15 },
        { lng: 140, lat: 35 }, { lng: 200, lat: -30 }, { lng: 260, lat: 10 },
      ];
      nodes.forEach(({ lng, lat }) => {
        const phase = ((lng + angle) * Math.PI) / 180;
        const latRad = (lat * Math.PI) / 180;
        const visible = Math.cos(phase) > 0;
        if (!visible) return;
        const x = cx + R * Math.cos(phase) * Math.cos(latRad);
        const y = cy + R * Math.sin(latRad);
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 8);
        glow.addColorStop(0, "rgba(100,255,218,0.9)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
      });

      angle = (angle + 0.25) % 360;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F] to-[#0D1A2E]" />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}

export default function SplineScene({ variant = "hero", url, className = "" }) {
  // Map variant from legacy url strings or explicit variant prop
  const resolvedVariant = variant !== "hero"
    ? variant
    : url?.includes("coin")
      ? "coins"
      : url?.includes("globe")
        ? "globe"
        : "hero";

  if (resolvedVariant === "coins") return <CoinsScene className={className} />;
  if (resolvedVariant === "globe") return <GlobeScene className={className} />;
  return <HeroScene className={className} />;
}

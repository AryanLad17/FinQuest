export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Kids palette — vibrant but not garish
        candy: {
          yellow: "#FFDD57",
          pink:   "#FF6B9D",
          cyan:   "#00D4FF",
          purple: "#8B5CF6",
          green:  "#34D399",
          orange: "#FB923C",
        },
        // Adult palette — premium dark finance
        vault: {
          bg:      "#050508",      // near-black with blue tint
          surface: "#0F0F1A",      // deep navy surface
          card:    "#141428",      // card background
          border:  "#1E1E38",      // subtle border
          gold:    "#F0C040",      // rich gold
          goldHover:"#FFD95C",    // hover gold
          teal:    "#2DD4CA",      // vivid teal
          tealDim: "#1A8A83",      // muted teal
          muted:   "#5A6080",      // muted text
          dim:     "#2A2A45",      // dimmed surface
        },
      },
      fontFamily: {
        kids:     ["Fredoka One", "cursive"],
        kidsbody: ["Nunito", "sans-serif"],
        adult:    ["Clash Display", "sans-serif"],
        adultbody:["DM Sans", "sans-serif"],
      },
      animation: {
        "float-slow":   "floatY 6s ease-in-out infinite alternate",
        "float-fast":   "floatY 3s ease-in-out infinite alternate",
        "spin-slow":    "spin 12s linear infinite",
        "bounce-soft":  "bounceSoft 2s ease-in-out infinite",
        "coin-rain":    "coinDrop 1s ease-in forwards",
        "glow-pulse":   "glowPulse 3s ease-in-out infinite",
        "drift":        "drift 20s ease-in-out infinite",
        "drift-slow":   "drift 30s ease-in-out infinite reverse",
        "slide-up":     "slideUp 0.4s ease-out",
        "fade-in":      "fadeIn 0.5s ease-out",
        "ping-slow":    "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
      keyframes: {
        floatY: {
          "0%":   { transform: "translateY(0px)" },
          "100%": { transform: "translateY(-14px)" },
        },
        bounceSoft: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-8px)" },
        },
        coinDrop: {
          "0%":   { transform: "translateY(-80px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(120px) rotate(720deg)", opacity: "0" },
        },
        glowPulse: {
          "0%,100%": { boxShadow: "0 0 20px rgba(240,192,64,0.2)" },
          "50%":     { boxShadow: "0 0 60px rgba(240,192,64,0.6)" },
        },
        drift: {
          "0%,100%": { transform: "translateY(0px) translateX(0px) rotate(0deg)" },
          "25%":     { transform: "translateY(-30px) translateX(15px) rotate(5deg)" },
          "50%":     { transform: "translateY(-10px) translateX(-20px) rotate(-3deg)" },
          "75%":     { transform: "translateY(-40px) translateX(10px) rotate(8deg)" },
        },
        slideUp: {
          from: { transform: "translateY(20px)", opacity: "0" },
          to:   { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
      backgroundImage: {
        "vault-gradient": "linear-gradient(135deg, #050508 0%, #0F0F1A 50%, #050508 100%)",
        "gold-glow":      "radial-gradient(circle, rgba(240,192,64,0.15) 0%, transparent 70%)",
        "teal-glow":      "radial-gradient(circle, rgba(45,212,202,0.1) 0%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

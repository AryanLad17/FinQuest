import { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import Button from "../components/ui/Button";

const FEATURES = [
  {
    icon: "🎮",
    title: "Kids Mode",
    desc: "Earn coins, complete quests, and unlock badges as you master money habits.",
    color: "from-yellow-500/10 to-amber-500/5",
    border: "border-yellow-500/20",
  },
  {
    icon: "💹",
    title: "Adult Mode",
    desc: "Track budgets, analyse spending patterns, and crush your financial goals.",
    color: "from-teal-500/10 to-cyan-500/5",
    border: "border-teal-500/20",
  },
  {
    icon: "🤖",
    title: "AI Advisor",
    desc: "Smart suggestions powered by your personal spending patterns and goals.",
    color: "from-purple-500/10 to-violet-500/5",
    border: "border-purple-500/20",
  },
];

const STATS = [
  { value: "₹2.4Cr+", label: "Assets Tracked" },
  { value: "12K+",    label: "Active Users" },
  { value: "94%",     label: "Goal Success" },
];

export default function Landing() {
  const nav = useNavigate();
  const titleRef = useRef();
  const subtitleRef = useRef();

  useEffect(() => {
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current.children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.3 }
      );
    }
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.8 }
      );
    }
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden font-adultbody">
      {/* Radial glow accents — pointer-events-none so they don't block currency symbols */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vh] bg-vault-gold/5 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vh] bg-vault-teal/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vh] bg-purple-700/6 rounded-full blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex justify-between items-center px-8 py-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-vault-gold text-2xl">◈</span>
          <span className="font-adult text-white text-2xl tracking-wider">
            Fin<span className="text-vault-gold">Quest</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => nav("/auth")}
            className="text-vault-muted text-sm hover:text-white transition-colors"
          >
            Sign In
          </button>
          <Button variant="primary" onClick={() => nav("/auth")}>
            Get Started →
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[88vh] px-6 text-center">
        {/* Decorative grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#F0C040 1px, transparent 1px), linear-gradient(90deg, #F0C040 1px, transparent 1px)",
            backgroundSize: "80px 80px"
          }}
        />

        <div ref={titleRef} className="z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-vault-gold/10 border border-vault-gold/20 text-vault-gold text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-vault-gold animate-ping-slow" />
            Financial OS for Every Age
          </div>
          <h1 className="font-adult text-6xl md:text-8xl text-white leading-[0.95] tracking-tight mb-2">
            Master Your
          </h1>
          <h1 className="font-adult text-6xl md:text-8xl text-vault-gold leading-[0.95] tracking-tight text-glow-gold">
            Money Quest.
          </h1>
        </div>

        <div ref={subtitleRef} className="z-10 mt-8">
          <p className="text-vault-muted text-lg max-w-md mx-auto leading-relaxed mb-10">
            From your first piggy bank to a full investment portfolio — FinQuest
            grows with you through every financial milestone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="primary"
              size="lg"
              className="rounded-2xl px-10 glow-gold"
              onClick={() => nav("/auth")}
            >
              Begin Your Quest ✦
            </Button>
            <button
              onClick={() => nav("/auth")}
              className="px-8 py-3 rounded-2xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 text-sm font-medium transition-all"
            >
              Watch Demo
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="z-10 mt-16 flex gap-12 justify-center flex-wrap">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-adult text-3xl text-vault-gold">{s.value}</p>
              <p className="text-vault-muted text-xs uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Feature cards — static, no floating animation */}
      <div className="relative z-10 max-w-5xl mx-auto px-8 pb-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className={`bg-gradient-to-br ${f.color} border ${f.border} rounded-2xl p-8 text-center
                        hover:scale-[1.02] hover:shadow-xl hover:shadow-black/40 transition-all duration-300 card-3d`}
          >
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="font-adult text-white text-xl mb-2 tracking-wide">{f.title}</h3>
            <p className="text-vault-muted text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

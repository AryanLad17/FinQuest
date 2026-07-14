import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useGamifyStore } from "../store/gamifyStore";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Auth() {
  const [tab, setTab] = useState("signup");
  const [form, setForm] = useState({ name: "", age: "", email: "", password: "" });
  const [error, setError] = useState("");
  const nav = useNavigate();

  const { login, signup, error: authError } = useAuthStore();
  const { initGamify } = useGamifyStore();

  const handleChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    setError("");
    if (tab === "signup") {
      if (!form.name || !form.age || !form.email || !form.password) {
        setError("All fields are required");
        return;
      }
      const age = parseInt(form.age);
      if (isNaN(age) || age < 1 || age > 120) {
        setError("Enter a valid age");
        return;
      }
      // Clear old persisted auth data before fresh signup
      localStorage.removeItem("finquest-auth");
      localStorage.removeItem("finquest-finance");
      const ok = await signup({ name: form.name, age, email: form.email, password: form.password });
      if (!ok) {
        setError(useAuthStore.getState().error || "Signup failed — try again");
        return;
      }
      initGamify();
    } else {
      if (!form.email || !form.password) {
        setError("Email and password required");
        return;
      }
      const ok = await login(form.email, form.password);
      if (!ok) {
        setError(useAuthStore.getState().error || "Invalid credentials");
        return;
      }
    }
    nav("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 font-adultbody">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px]
                        bg-vault-gold/6 rounded-full blur-[130px]" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="border border-vault-border rounded-[2rem] p-10 shadow-2xl card-3d"
             style={{ background: "rgba(14, 14, 28, 0.92)", backdropFilter: "blur(40px)" }}>
          
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-3 cursor-pointer" onClick={() => nav("/")}>
              <span className="text-vault-gold text-2xl">◈</span>
              <h1 className="font-adult text-vault-gold text-4xl tracking-tighter">
                FinQuest
              </h1>
            </div>
            <p className="text-vault-muted text-sm uppercase tracking-widest font-medium">
              {tab === "signup" ? "Create your legacy" : "Resume your journey"}
            </p>
          </div>

          <div className="flex rounded-2xl bg-black/40 p-1.5 mb-8 border border-white/5">
            {["signup", "login"].map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setError(""); }}
                className={`flex-1 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all
                  ${tab === t
                    ? "bg-vault-gold text-vault-bg shadow-xl"
                    : "text-vault-muted hover:text-white"
                  }`}
              >
                {t === "signup" ? "Join" : "Enter"}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {tab === "signup" && (
              <>
                <Input name="name"  label="Full Name"  value={form.name}  onChange={handleChange} placeholder="Arjun Sharma" />
                <Input name="age"   label="Current Age"   value={form.age}   onChange={handleChange} placeholder="e.g. 14" type="number" />
              </>
            )}
            <Input name="email"    label="E-Mail Address"    value={form.email}    onChange={handleChange} placeholder="arjun@finquest.com" type="email" />
            <Input name="password" label="Security Key" value={form.password} onChange={handleChange} placeholder="••••••••" type="password" />
          </div>

          {error && (
            <p className="mt-4 text-red-400 text-xs font-medium text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20">
              {error}
            </p>
          )}

          <Button
            variant="primary"
            size="lg"
            className="w-full mt-8 h-14 text-sm uppercase tracking-[0.2em] font-bold"
            onClick={handleSubmit}
          >
            {tab === "signup" ? "Generate Identity" : "Authorize Entry"}
          </Button>

          {tab === "signup" && (
            <p className="mt-6 text-center text-[10px] text-vault-muted uppercase tracking-tighter leading-relaxed">
              *By joining, you agree to level up your financial status. <br/>
              Under 18? Experience the Explorer interface.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

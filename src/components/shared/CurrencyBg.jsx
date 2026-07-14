// Floating $/₹ currency symbols as a fixed decorative background layer
const SYMBOLS = [
  { sym: "$",  x: "8%",  y: "12%", size: "8rem",  dur: "22s", delay: "0s",   dir: "normal",  cls: "" },
  { sym: "₹",  x: "88%", y: "8%",  size: "6rem",  dur: "18s", delay: "3s",   dir: "reverse", cls: "" },
  { sym: "$",  x: "72%", y: "55%", size: "10rem", dur: "26s", delay: "1s",   dir: "normal",  cls: "teal" },
  { sym: "₹",  x: "5%",  y: "65%", size: "7rem",  dur: "20s", delay: "5s",   dir: "reverse", cls: "" },
  { sym: "$",  x: "45%", y: "80%", size: "5rem",  dur: "16s", delay: "2s",   dir: "normal",  cls: "teal" },
  { sym: "₹",  x: "30%", y: "30%", size: "9rem",  dur: "28s", delay: "7s",   dir: "reverse", cls: "" },
  { sym: "$",  x: "60%", y: "15%", size: "6rem",  dur: "24s", delay: "4s",   dir: "normal",  cls: "teal" },
  { sym: "₹",  x: "92%", y: "78%", size: "8rem",  dur: "19s", delay: "9s",   dir: "normal",  cls: "" },
  { sym: "$",  x: "18%", y: "88%", size: "5rem",  dur: "21s", delay: "6s",   dir: "reverse", cls: "teal" },
  { sym: "₹",  x: "52%", y: "48%", size: "11rem", dur: "30s", delay: "11s",  dir: "normal",  cls: "" },
  { sym: "$",  x: "78%", y: "32%", size: "7rem",  dur: "17s", delay: "8s",   dir: "reverse", cls: "teal" },
  { sym: "₹",  x: "22%", y: "50%", size: "6rem",  dur: "23s", delay: "13s",  dir: "normal",  cls: "" },
];

export default function CurrencyBg() {
  return (
    <div className="currency-bg">
      {SYMBOLS.map((s, i) => (
        <span
          key={i}
          className={`currency-symbol ${s.cls}`}
          style={{
            left: s.x,
            top: s.y,
            fontSize: s.size,
            "--drift-dur": s.dur,
            "--drift-delay": s.delay,
            "--drift-dir": s.dir,
          }}
        >
          {s.sym}
        </span>
      ))}
    </div>
  );
}

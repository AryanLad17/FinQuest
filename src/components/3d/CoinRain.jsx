import { useEffect, useState } from "react";

const COIN = "🪙";

export default function CoinRain({ trigger, count = 12 }) {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    if (!trigger) return;

    const newCoins = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      left: `${Math.random() * 90 + 5}%`,
      delay: `${Math.random() * 0.8}s`,
      size: `${Math.random() * 1.5 + 1}rem`,
    }));

    setCoins(newCoins);
    const timer = setTimeout(() => setCoins([]), 2000);
    return () => clearTimeout(timer);
  }, [trigger, count]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {coins.map((coin) => (
        <span
          key={coin.id}
          className="absolute animate-coin-rain"
          style={{
            left: coin.left,
            top: "-40px",
            fontSize: coin.size,
            animationDelay: coin.delay,
          }}
        >
          {COIN}
        </span>
      ))}
    </div>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CoinCounter({ coins }) {
  const countRef = useRef();
  const prevCoins = useRef(coins);

  useEffect(() => {
    if (coins !== prevCoins.current) {
      gsap.fromTo(countRef.current,
        { scale: 1.5, color: "#FFE14D" },
        { scale: 1, color: "#FFFFFF", duration: 0.5 }
      );
      prevCoins.current = coins;
    }
  }, [coins]);

  return (
    <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 border border-white/10">
      <span className="text-xl">🪙</span>
      <span ref={countRef} className="font-kids text-white text-lg">
        {coins}
      </span>
    </div>
  );
}

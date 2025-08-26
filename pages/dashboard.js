import { useEffect, useState } from "react";
import { showInterstitial, showRewarded } from "@/lib/ads";

export default function Dashboard() {
  const [coins, setCoins] = useState(0);
  const [lastOnline, setLastOnline] = useState(Date.now());

  useEffect(() => {
    const now = Date.now();
    const diff = Math.min((now - lastOnline) / 1000 / 60 / 60, 3);
    setCoins((prev) => prev + Math.floor(diff * 10));
    setLastOnline(now);
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>💰 Kazanç: {coins} coin</p>
      <button onClick={showInterstitial}>Reklam Göster</button>
      <button onClick={showRewarded}>2x Kazanç</button>
    </div>
  );
}

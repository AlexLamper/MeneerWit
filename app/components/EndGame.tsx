import { GameState } from "@/lib/gameLogic";
import { useEffect, useState } from "react";
import Link from "next/link";
import { showAfterGameAd } from "@/lib/ads";
import { useIsPremium } from "@/lib/premium";
import confetti from "canvas-confetti";
import { ChevronRight } from "lucide-react";
import { PlayerAvatar, RoleBadge } from "./GameBits";

interface EndGameProps {
  gameState: GameState | null;
  onRestart: () => void;
  onHome: () => void;
  playSound: (type: 'click' | 'win' | 'lose') => void;
}

export default function EndGame({ gameState, onRestart, onHome }: EndGameProps) {
  const premium = useIsPremium();
  const [busy, setBusy] = useState(false);

  // Before the players can continue, show the after-game ad (skipped for
  // "zonder advertenties" buyers and when no ad is available).
  const continueWith = async (action: () => void) => {
    if (busy) return;
    setBusy(true);
    if (!premium) await showAfterGameAd();
    setBusy(false);
    action();
  };

  useEffect(() => {
    if (gameState?.winner) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: NodeJS.Timeout = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [gameState?.winner]);

  if (!gameState) return null;

  return (
    <div className="flex flex-col h-full p-6 items-center justify-center text-center animate-zoom-in">
      <div className="text-sm font-bold uppercase tracking-[0.3em] mb-4 text-muted-foreground">Einde Spel</div>
      <h2 className={`text-5xl font-black mb-8 leading-tight tracking-tight animate-pop-in ${
        gameState.winner === "Burgers" ? "text-burger" : gameState.winner === "Mister White" ? "text-misterwhite" : "text-undercover"
      }`}>
        {gameState.winner === "Burgers" ? "Burgers winnen!" : 
         gameState.winner === "Mister White" ? "Mister White wint!" : 
         "Infiltranten winnen!"}
      </h2>

      <div className="w-full space-y-2 mb-12 max-h-[40vh] overflow-y-auto pr-2">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground px-4 mb-2">
          <span>Speler</span>
          <span>Rol & Woord</span>
        </div>
        {gameState.players.map(player => (
          <div key={player.id} className={`flex justify-between items-center gap-3 px-4 py-3 rounded-2xl transition-all hover:scale-[1.01] ${player.isEliminated ? 'bg-secondary opacity-60' : 'bg-secondary hover:bg-secondary/80'}`}>
            <div className="font-bold flex items-center gap-2.5 min-w-0">
              <PlayerAvatar name={player.name} id={player.id} muted={player.isEliminated} />
              {player.isEliminated && <span className="text-xs">💀</span>}
              <span className="truncate">{player.name}</span>
            </div>
            <div className="text-right flex flex-col items-end gap-1 shrink-0">
              <RoleBadge role={player.role} />
              {player.word && <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{player.word}</div>}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <button 
          onClick={() => continueWith(onRestart)}
          disabled={busy}
          className="w-full py-5 btn-game rounded-2xl font-bold text-xl flex items-center justify-center gap-2"
        >
          Opnieuw spelen
          <ChevronRight className="w-5 h-5" />
        </button>
        <button 
          onClick={() => continueWith(onHome)}
          disabled={busy}
          className="w-full py-4 btn-game-secondary rounded-2xl font-bold text-lg"
        >
          Terug naar start
        </button>
        {!premium && (
          <Link
            href="/premium"
            className="text-xs font-semibold text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors"
          >
            Geen advertenties meer? Eenmalig €1,99
          </Link>
        )}
      </div>
    </div>
  );
}

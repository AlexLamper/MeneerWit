import { CATEGORIES } from "@/lib/gameData";
import { ChevronDown, ChevronRight, MoveHorizontal } from "lucide-react";

interface SetupViewProps {
  playerCount: number;
  setPlayerCount: (count: number) => void;
  roles: { burgers: number; undercovers: number; misterWhites: number };
  setRoles: React.Dispatch<React.SetStateAction<{ burgers: number; undercovers: number; misterWhites: number }>>;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  customWordPair: { burger: string; undercover: string };
  setCustomWordPair: (pair: { burger: string; undercover: string }) => void;
  misterWhiteHintEnabled: boolean;
  setMisterWhiteHintEnabled: (enabled: boolean) => void;
  onStartGame: () => void;
  onBack: () => void;
  playSound: (type: 'click' | 'win' | 'lose') => void;
}

export default function SetupView({ 
  playerCount, 
  setPlayerCount, 
  roles, 
  setRoles, 
  selectedCategory,
  setSelectedCategory,
  customWordPair,
  setCustomWordPair,
  misterWhiteHintEnabled,
  setMisterWhiteHintEnabled,
  onStartGame, 
  onBack, 
  playSound 
}: SetupViewProps) {
  const totalRoles = roles.burgers + roles.undercovers + roles.misterWhites;
  const isValid = totalRoles === playerCount && roles.burgers >= 2;

  const updateRole = (type: keyof typeof roles, delta: number) => {
    playSound('click');
    setRoles(prev => {
      const next = { ...prev, [type]: Math.max(0, prev[type] + delta) };
      return next;
    });
  };

  return (
    <div className="flex flex-col h-full p-4 sm:p-6 overflow-hidden">
      <div className="flex items-center mb-4 sm:mb-6 gap-4">
        <button 
          onClick={onBack} 
          className="w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-full hover:bg-secondary/80 transition-colors font-bold bg-white dark:bg-secondary border border-black/15 dark:border-border/70 shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="-ml-0.5"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <h2 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-br from-foreground to-foreground/60">Spelconfiguratie</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-3 sm:space-y-4">
        <div>
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px] mb-1 sm:mb-2">Aantal spelers</p>
          <div className="text-3xl sm:text-4xl font-bold mb-2">{playerCount} spelers</div>
          <input
            type="range"
            min="3"
            max="20"
            step="1"
            value={playerCount}
            onChange={(e) => setPlayerCount(parseInt(e.target.value))}
            style={{ ["--fill" as string]: `${((playerCount - 3) / 17) * 100}%` }}
            className="custom-slider"
            aria-label="Aantal spelers"
          />
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground mt-1.5">
            <span>3</span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MoveHorizontal className="w-4 h-4" /> Sleep om te kiezen
            </span>
            <span>20</span>
          </div>
        </div>

        <div className="space-y-2 sm:space-y-3">
          <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Rolverdeling</p>
          
          <div className="flex items-center justify-between p-2 sm:p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
            <div>
              <div className="font-bold text-xs sm:text-sm">Burgers</div>
              <div className="text-[10px] text-muted-foreground">Hebben het woord</div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => updateRole("burgers", -1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">-</button>
              <span className="font-bold text-base sm:text-lg w-5 text-center">{roles.burgers}</span>
              <button onClick={() => updateRole("burgers", 1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">+</button>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 sm:p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
            <div>
              <div className="font-bold text-xs sm:text-sm">Undercovers</div>
              <div className="text-[10px] text-muted-foreground">Hebben een ander woord</div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => updateRole("undercovers", -1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">-</button>
              <span className="font-bold text-base sm:text-lg w-5 text-center">{roles.undercovers}</span>
              <button onClick={() => updateRole("undercovers", 1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">+</button>
            </div>
          </div>

          <div className="flex items-center justify-between p-2 sm:p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors">
            <div>
              <div className="font-bold text-xs sm:text-sm">Mister White</div>
              <div className="text-[10px] text-muted-foreground">Heeft geen woord</div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => updateRole("misterWhites", -1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">-</button>
              <span className="font-bold text-base sm:text-lg w-5 text-center">{roles.misterWhites}</span>
              <button onClick={() => updateRole("misterWhites", 1)} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-border flex items-center justify-center font-bold hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all active:scale-90">+</button>
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:space-y-4">
          <div className="space-y-2">
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Woord Categorie</p>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  playSound("click");
                  setSelectedCategory(e.target.value);
                }}
                aria-label="Kies woord categorie"
                className="w-full appearance-none cursor-pointer rounded-xl border-2 border-border bg-secondary py-3 pl-3 pr-10 text-sm font-bold text-foreground shadow-sm outline-none transition-all hover:bg-secondary/80 focus:border-primary focus:ring-2 focus:ring-primary/40"
              >
                {Object.keys(CATEGORIES).map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
              Eigen Woorden (Optioneel)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Burger"
                value={customWordPair.burger}
                onChange={(e) => setCustomWordPair({ ...customWordPair, burger: e.target.value })}
                className="bg-secondary p-3 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
              <input
                type="text"
                placeholder="Undercover"
                value={customWordPair.undercover}
                onChange={(e) => setCustomWordPair({ ...customWordPair, undercover: e.target.value })}
                className="bg-secondary p-3 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5 pb-2">
            <p className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">
              Mister White Hint
            </p>
            <div
              onClick={() => {
                playSound('click');
                setMisterWhiteHintEnabled(!misterWhiteHintEnabled);
              }}
              className="flex items-center justify-between p-3 bg-secondary rounded-xl hover:bg-secondary/80 transition-colors cursor-pointer"
            >
              <div>
                <div className="font-bold text-xs sm:text-sm">Hint voor Mister White</div>
                <div className="text-[10px] text-muted-foreground">
                  {misterWhiteHintEnabled
                    ? "Aan: Mister White ziet de categorie van het woord"
                    : "Uit: standaard gameplay zonder hint"}
                </div>
              </div>
              <div className={`w-12 h-6 rounded-full relative transition-colors ${misterWhiteHintEnabled ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-background rounded-full shadow-sm transition-all ${misterWhiteHintEnabled ? 'right-1' : 'left-1'}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {!isValid && (
        <div className="p-4 sm:p-5 bg-destructive/10 border border-destructive/25 text-destructive rounded-2xl mb-4 animate-fade-in">
          <div className="text-sm sm:text-base font-black mb-1">Controleer je rolverdeling</div>
          <div className="text-xs sm:text-sm leading-relaxed">
            {totalRoles !== playerCount
              ? `Je hebt nu ${totalRoles} rollen gekozen, maar er zijn ${playerCount} spelers. Zorg dat het totaal aantal rollen precies gelijk is aan het aantal spelers.`
              : "Je hebt minimaal 2 Burgers nodig om een geldig spel te starten."}
          </div>
        </div>
      )}

      <button 
        disabled={!isValid}
        onClick={onStartGame}
        className="mt-2 w-full py-3 btn-game rounded-xl font-bold text-lg disabled:opacity-30 flex items-center justify-center gap-2"
      >
        Start spel
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

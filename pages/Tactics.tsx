import React from 'react';
import BottomNav from '../components/BottomNav';

const Tactics: React.FC = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white overflow-x-hidden antialiased">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 justify-between border-b border-white/5">
        <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] flex-1">Táticas de Jogo</h2>
        <div className="flex items-center justify-end gap-2">
          <button className="flex items-center justify-center rounded-full w-10 h-10 bg-surface-dark hover:bg-white/10 text-white transition-colors">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </header>

      {/* Main Content Scroll */}
      <main className="flex-1 flex flex-col pb-24 overflow-y-auto no-scrollbar">
        {/* Hero: Interactive Pitch View */}
        <div className="w-full px-4 pt-6 pb-2">
          <div className="relative w-full aspect-[3/4] max-h-[500px] bg-[#1a2e22] rounded-3xl overflow-hidden border border-white/10 shadow-2xl mx-auto pitch-pattern">
            {/* Pitch Markings */}
            <div className="absolute inset-4 border-2 border-white/20 rounded-xl"></div>
            {/* Center Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-white/20 rounded-full"></div>
            {/* Center Line */}
            <div className="absolute top-1/2 left-4 right-4 h-px bg-white/20"></div>
            {/* Goal Area Top */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-16 border-b-2 border-l-2 border-r-2 border-white/20 rounded-b-lg"></div>
            {/* Goal Area Bottom */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-16 border-t-2 border-l-2 border-r-2 border-white/20 rounded-t-lg"></div>
            
            {/* Players (2-3-1 Formation) */}
            {/* GK */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="w-8 h-8 rounded-full bg-yellow-400 text-black font-bold flex items-center justify-center text-xs shadow-lg z-10">GK</div>
            </div>
            {/* Defenders */}
            <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-10 h-10 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm z-10">2</div>
              <span className="text-[10px] text-white/70 font-medium">ZAG</span>
            </div>
            <div className="absolute bottom-1/4 right-1/3 translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-10 h-10 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm z-10">3</div>
              <span className="text-[10px] text-white/70 font-medium">ZAG</span>
            </div>
            {/* Midfielders */}
            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-10 h-10 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm z-10">4</div>
              {/* Movement Arrow SVG */}
              <svg className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-12 text-primary/50" fill="none" stroke="currentColor" strokeDasharray="4 2" strokeWidth="2" viewBox="0 0 24 48">
                <path d="M12 48 V4 M12 0 L8 6 M12 0 L16 6"></path>
              </svg>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-10 h-10 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm z-10">5</div>
              <span className="text-[10px] text-white/70 font-medium">MEI</span>
            </div>
            <div className="absolute top-1/2 right-1/4 translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-10 h-10 rounded-full bg-primary text-black font-bold flex items-center justify-center text-sm z-10">6</div>
              <svg className="absolute -top-8 left-1/2 -translate-x-1/2 w-6 h-12 text-primary/50" fill="none" stroke="currentColor" strokeDasharray="4 2" strokeWidth="2" viewBox="0 0 24 48">
                <path d="M12 48 V4 M12 0 L8 6 M12 0 L16 6"></path>
              </svg>
            </div>
            {/* Striker */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="player-node w-11 h-11 rounded-full bg-primary text-black font-bold flex items-center justify-center text-base z-10 ring-4 ring-primary/20">9</div>
              <span className="text-[10px] text-white/70 font-medium">ATA</span>
            </div>
          </div>
        </div>

        {/* Active Formation Details */}
        <div className="px-4 py-2">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-white text-[28px] font-bold leading-tight">2-3-1 Clássica</h1>
            <button className="bg-surface-dark p-2 rounded-full text-primary hover:bg-white/10">
              <span className="material-symbols-outlined">bookmark_border</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex h-7 shrink-0 items-center justify-center rounded-full bg-primary/20 px-3 border border-primary/20">
              <span className="text-primary text-xs font-bold uppercase tracking-wide">Equilibrada</span>
            </div>
            <div className="flex h-7 shrink-0 items-center justify-center rounded-full bg-surface-dark px-3 border border-white/5">
              <span className="text-gray-400 text-xs font-medium">Posse de Bola</span>
            </div>
          </div>
          <p className="text-gray-300 text-base leading-relaxed mb-6">
            A formação mais utilizada no futebol soçaite. Oferece um equilíbrio perfeito entre defesa sólida e opções de ataque pelas alas. Ideal para times que gostam de controlar o ritmo.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="bg-surface-dark p-3 rounded-2xl border border-white/5">
              <div className="flex items-center gap-2 mb-1 text-primary">
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                <span className="text-sm font-bold">Vantagens</span>
              </div>
              <ul className="text-xs text-gray-400 space-y-1 list-disc list-inside ml-1">
                <li>Cobertura lateral forte</li>
                <li>Pivô sempre apoiado</li>
              </ul>
            </div>
            <div className="bg-surface-dark p-3 rounded-2xl border border-white/5">
              <div className="flex items-center gap-2 mb-1 text-red-400">
                <span className="material-symbols-outlined text-[20px]">cancel</span>
                <span className="text-sm font-bold">Riscos</span>
              </div>
              <ul className="text-xs text-gray-400 space-y-1 list-disc list-inside ml-1">
                <li>Meio pode ficar vazio</li>
                <li>Exige alas rápidos</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Exploration Section */}
        <div className="bg-surface-dark rounded-t-[2.5rem] p-6 pb-20 relative">
          {/* Handle Visual */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/10 rounded-full"></div>
          <div className="flex items-center justify-between mb-4 mt-2">
            <h3 className="text-white text-lg font-bold">Explorar Formações</h3>
            <button className="text-primary text-sm font-medium">Ver todas</button>
          </div>
          {/* Chips Filter */}
          <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
            <button className="flex h-8 shrink-0 items-center justify-center rounded-full bg-primary text-black px-4 font-bold text-sm transition-transform active:scale-95">Todas</button>
            <button className="flex h-8 shrink-0 items-center justify-center rounded-full bg-[#28392e] text-white px-4 text-sm border border-white/5 hover:bg-[#324639] transition-colors">Defensiva</button>
            <button className="flex h-8 shrink-0 items-center justify-center rounded-full bg-[#28392e] text-white px-4 text-sm border border-white/5 hover:bg-[#324639] transition-colors">Ofensiva</button>
          </div>
          {/* Tactics Grid */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-4">
            {/* Card 1 */}
            <div className="group flex flex-col gap-2 cursor-pointer">
              <div className="relative w-full aspect-square bg-[#1a2c20] rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(19,236,91,0.1)]">
                 <div className="absolute inset-0 bg-primary/5"></div>
                {/* Mini Diagram 3-2-1 */}
                <div className="absolute inset-0 flex flex-col justify-between py-4 px-6 opacity-60">
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-between px-2"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-between"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-yellow-400"></div></div>
                </div>
              </div>
              <div>
                <p className="text-white text-sm font-bold leading-tight group-hover:text-primary transition-colors">3-2-1 Pirâmide</p>
                <p className="text-[#9db9a6] text-xs">Defensiva</p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="group flex flex-col gap-2 cursor-pointer">
              <div className="relative w-full aspect-square bg-[#1a2c20] rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(19,236,91,0.1)]">
                 <div className="absolute inset-0 bg-primary/5"></div>
                {/* Mini Diagram 2-2-2 */}
                <div className="absolute inset-0 flex flex-col justify-between py-4 px-6 opacity-60">
                  <div className="flex justify-between px-2"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-between px-2"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-between px-2"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-yellow-400"></div></div>
                </div>
              </div>
              <div>
                <p className="text-white text-sm font-bold leading-tight group-hover:text-primary transition-colors">2-2-2 Quadrado</p>
                <p className="text-[#9db9a6] text-xs">Ofensiva</p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="group flex flex-col gap-2 cursor-pointer">
               <div className="relative w-full aspect-square bg-[#1a2c20] rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(19,236,91,0.1)]">
                 <div className="absolute inset-0 bg-primary/5"></div>
                {/* Mini Diagram 1-4-1 */}
                <div className="absolute inset-0 flex flex-col justify-between py-4 px-6 opacity-60">
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-between"><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-white"></div></div>
                  <div className="flex justify-center"><div className="w-2 h-2 rounded-full bg-yellow-400"></div></div>
                </div>
              </div>
              <div>
                <p className="text-white text-sm font-bold leading-tight group-hover:text-primary transition-colors">1-4-1 Total</p>
                <p className="text-[#9db9a6] text-xs">Controle</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button / Bottom Bar */}
      <div className="fixed bottom-0 w-full p-4 bg-gradient-to-t from-background-dark via-background-dark to-transparent z-50 pointer-events-none pb-20">
        <button className="pointer-events-auto w-full bg-primary hover:bg-[#11d852] text-background-dark h-14 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(19,236,91,0.3)] flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
          <span className="material-symbols-outlined">sports_soccer</span>
          Aplicar ao Time
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Tactics;
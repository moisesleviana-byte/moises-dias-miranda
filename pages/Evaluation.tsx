import React from 'react';
import { useNavigate } from 'react-router-dom';

const Evaluation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display">
      {/* Top App Bar */}
      <header className="sticky top-0 z-50 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-200 dark:border-white/5 px-4 py-4 flex items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-900 dark:text-white">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-white text-center flex-1">Avaliação da Partida</h1>
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-gray-900 dark:text-white">more_vert</span>
        </button>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 flex flex-col pb-24 overflow-y-auto no-scrollbar">
        {/* Headline / Match Context */}
        <div className="pt-6 pb-2 px-6 text-center">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Resultado Final</p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">3 <span className="text-gray-400 text-xl mx-2">x</span> 1</h2>
          <div className="inline-flex items-center gap-2 bg-gray-200 dark:bg-white/5 px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-base text-primary icon-filled">calendar_today</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200">vs. Eagles FC - 14/10</span>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="sticky top-[72px] z-40 bg-background-light dark:bg-background-dark py-4">
          <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar snap-x">
            <button className="snap-start shrink-0 h-9 px-5 rounded-full bg-primary text-background-dark font-semibold text-sm transition-transform active:scale-95">
              Pendentes
            </button>
            {['Todos', 'Goleiros', 'Defesa', 'Meio'].map((filter) => (
              <button key={filter} className="snap-start shrink-0 h-9 px-5 rounded-full bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-gray-300 font-medium text-sm transition-transform active:scale-95 hover:bg-gray-300 dark:hover:bg-white/20">
                {filter}
              </button>
            ))}
          </div>
          {/* Fade gradient on right for scroll indication */}
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent pointer-events-none"></div>
        </div>

        {/* Players List */}
        <div className="flex flex-col gap-4 px-4 mt-2">
          {/* Card 1: Rated Player */}
          <div className="bg-white dark:bg-card-dark rounded-xl p-4 shadow-sm ring-1 ring-gray-100 dark:ring-white/5">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img src="https://picsum.photos/seed/carlos/60/60" alt="Carlos" className="w-14 h-14 rounded-full object-cover ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-card-dark" />
                <div className="absolute -bottom-1 -right-1 bg-primary text-background-dark text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-card-dark">GK</div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-900 dark:text-white font-bold text-lg truncate">Carlos "Paredão"</h3>
                <p className="text-primary text-sm font-medium">Goleiro</p>
              </div>
              <button className="text-gray-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">visibility_off</span>
              </button>
            </div>
            {/* Rating */}
            <div className="flex flex-col items-center gap-2 mb-4">
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(i => (
                  <button key={i} className="text-primary hover:scale-110 transition-transform"><span className="material-symbols-outlined text-4xl icon-filled">star</span></button>
                ))}
                <button className="text-gray-300 dark:text-gray-600 hover:scale-110 transition-transform"><span className="material-symbols-outlined text-4xl icon-outlined">star</span></button>
              </div>
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Muito bom (4.0)</span>
            </div>
            {/* Comment Input */}
            <div className="relative">
              <textarea className="w-full bg-gray-50 dark:bg-black/20 text-gray-900 dark:text-gray-200 text-sm rounded-lg border-0 ring-1 ring-gray-200 dark:ring-white/10 focus:ring-2 focus:ring-primary placeholder-gray-400 p-3 resize-none h-20" placeholder="Adicione um comentário..."></textarea>
              <div className="absolute bottom-2 right-2">
                <span className="text-[10px] text-gray-400">Salvo</span>
              </div>
            </div>
          </div>

          {/* Card 2: Unrated Player */}
          <div className="bg-white dark:bg-card-dark rounded-xl p-4 shadow-sm ring-1 ring-gray-100 dark:ring-white/5 border-l-4 border-primary">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <img src="https://picsum.photos/seed/lucas/60/60" alt="Lucas" className="w-14 h-14 rounded-full object-cover grayscale opacity-80" />
                <div className="absolute -bottom-1 -right-1 bg-gray-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-card-dark">ATA</div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-900 dark:text-white font-bold text-lg truncate">Lucas Silva</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Atacante</p>
              </div>
              <button aria-label="Did not play toggle" className="text-gray-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl" title="Não jogou">do_not_disturb_on</span>
              </button>
            </div>
            {/* Rating */}
            <div className="flex flex-col items-center gap-2 mb-4">
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <button key={i} className="text-gray-300 dark:text-gray-600 hover:text-primary transition-colors hover:scale-110"><span className="material-symbols-outlined text-4xl icon-outlined">star</span></button>
                ))}
              </div>
              <span className="text-sm font-medium text-primary animate-pulse">Toque para avaliar</span>
            </div>
            <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-dashed border-gray-300 dark:border-white/20 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors group">
              <span className="material-symbols-outlined text-gray-400 group-hover:text-primary text-sm">edit_note</span>
              <span className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-primary">Adicionar observação</span>
            </button>
          </div>

           {/* Card 4: Did not play */}
           <div className="bg-gray-100 dark:bg-white/5 rounded-xl p-4 opacity-60">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gray-300 dark:bg-white/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl text-gray-500 dark:text-gray-400">person</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-600 dark:text-gray-300 font-medium text-lg truncate line-through">André Luiz</h3>
                <p className="text-gray-500 dark:text-gray-500 text-sm">Zagueiro</p>
              </div>
              <div className="px-3 py-1 bg-gray-200 dark:bg-black/40 rounded-full">
                <span className="text-xs font-bold text-gray-500">Não jogou</span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Sticky Footer / Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-8 pointer-events-none max-w-md mx-auto">
        <button className="pointer-events-auto w-full bg-primary hover:bg-primary/90 active:scale-[0.98] text-background-dark font-bold text-lg h-14 rounded-full shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all">
          <span>Salvar Avaliações</span>
          <span className="material-symbols-outlined icon-filled">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default Evaluation;
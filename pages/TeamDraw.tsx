import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeamDraw: React.FC = () => {
  const navigate = useNavigate();
  const [playersPerTeam, setPlayersPerTeam] = useState(5);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased min-h-screen flex flex-col overflow-hidden">
      {/* Top App Bar */}
      <header className="flex items-center justify-between p-4 sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
        <button 
          onClick={() => navigate('/')}
          className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-black dark:text-white"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-black dark:text-white text-lg font-bold tracking-tight">Sorteio de Jogos</h1>
        <button className="flex size-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-black dark:text-white">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6 p-4 pb-24 overflow-y-auto no-scrollbar">
        {/* Hero Visualization */}
        <div className="w-full relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-sm">
          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
          <div className="relative p-6 flex flex-col items-center justify-center gap-4">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Formação dos Times</span>
            <div className="flex items-center gap-8">
              {/* Team A Representation */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex -space-x-3 rtl:space-x-reverse">
                  {[1,2].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-surface-light dark:border-surface-dark flex items-center justify-center text-xs font-bold text-gray-500">{i}</div>
                  ))}
                  {[3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary border-2 border-surface-light dark:border-surface-dark flex items-center justify-center text-xs font-bold text-background-dark">{i}</div>
                  ))}
                </div>
                <span className="text-xs font-medium text-gray-900 dark:text-white">Time A</span>
              </div>
              <div className="text-xl font-black text-gray-300 dark:text-gray-600">VS</div>
              {/* Team B Representation */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex -space-x-3 rtl:space-x-reverse">
                   {[1,2].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-surface-light dark:border-surface-dark flex items-center justify-center text-xs font-bold text-gray-500">{i}</div>
                  ))}
                  {[3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-primary border-2 border-surface-light dark:border-surface-dark flex items-center justify-center text-xs font-bold text-background-dark">{i}</div>
                  ))}
                </div>
                <span className="text-xs font-medium text-gray-900 dark:text-white">Time B</span>
              </div>
            </div>
            <div className="mt-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold">
              {playersPerTeam} JOGADORES POR TIME
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white px-2">Configuração</h2>
          <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-5 shadow-sm space-y-6">
            {/* Quick Selection Segmented Control */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Jogadores por time</label>
                <span className="text-2xl font-bold text-primary">{playersPerTeam}</span>
              </div>
              <div className="flex w-full bg-gray-100 dark:bg-[#28392e] rounded-full p-1 relative">
                {[4, 5, 6, 7].map((val) => (
                  <label key={val} className="flex-1 text-center cursor-pointer relative z-10">
                    <input 
                      className="peer sr-only" 
                      name="players" 
                      type="radio" 
                      value={val} 
                      checked={playersPerTeam === val}
                      onChange={() => setPlayersPerTeam(val)}
                    />
                    <div className="w-full h-9 flex items-center justify-center rounded-full text-sm font-medium text-gray-500 dark:text-gray-400 transition-all peer-checked:bg-white dark:peer-checked:bg-background-dark peer-checked:text-black dark:peer-checked:text-white peer-checked:shadow-sm">
                      {val}
                    </div>
                  </label>
                ))}
              </div>
              {/* Fine tune slider */}
              <div className="mt-6">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Ajuste fino (1-11)</p>
                <div className="relative w-full h-6 flex items-center">
                  <input 
                    className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer" 
                    max="11" 
                    min="1" 
                    type="range" 
                    value={playersPerTeam}
                    onChange={(e) => setPlayersPerTeam(Number(e.target.value))}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-gray-400 dark:text-gray-500 font-medium px-1 mt-1">
                  <span>1</span>
                  <span>6</span>
                  <span>11</span>
                </div>
              </div>
            </div>
            
            <div className="h-px bg-gray-100 dark:bg-gray-800 w-full"></div>

            {/* Toggles */}
            <div className="space-y-4">
              {[
                { title: 'Balancear por nível', desc: 'Distribui a força dos times', icon: 'equalizer', color: 'blue' },
                { title: 'Separar goleiros', desc: 'Um goleiro por equipe', icon: 'security', color: 'purple' },
                { title: 'Misturar posições', desc: 'Evita muitos atacantes juntos', icon: 'shuffle', color: 'orange' }
              ].map((toggle, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`size-8 rounded-full bg-${toggle.color}-100 dark:bg-${toggle.color}-900/30 flex items-center justify-center text-${toggle.color}-600 dark:text-${toggle.color}-400`}>
                      <span className="material-symbols-outlined text-[20px]">{toggle.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">{toggle.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{toggle.desc}</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={idx !== 2} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Status */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 dark:text-gray-400">Resumo do Sorteio</span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">22 Jogadores confirmados</span>
          </div>
          <div className="flex gap-2">
            <div className="text-right">
              <div className="text-xs font-bold text-primary">4 Times</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">de {playersPerTeam} jogadores</div>
            </div>
            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
            <div className="text-left">
              <div className="text-xs font-bold text-orange-500">2 Reservas</div>
              <div className="text-[10px] text-gray-500 dark:text-gray-400">sobrando</div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Action Button Area */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent z-40 pb-8 max-w-md mx-auto">
        <button className="w-full group relative overflow-hidden bg-primary hover:bg-[#0fd651] active:bg-[#0db846] text-background-dark font-bold text-lg rounded-full h-14 shadow-[0_0_20px_rgba(19,236,91,0.3)] transition-all transform active:scale-[0.98]">
          <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
          <div className="flex items-center justify-center gap-2 relative z-10">
            <span className="material-symbols-outlined">casino</span>
            SORTEAR EQUIPES
          </div>
        </button>
      </div>
    </div>
  );
};

export default TeamDraw;
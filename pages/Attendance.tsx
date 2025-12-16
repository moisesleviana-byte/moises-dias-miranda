import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Attendance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark font-display antialiased">
      {/* Top App Bar */}
      <div className="flex items-center bg-surface-light dark:bg-background-dark p-4 pb-2 justify-between sticky top-0 z-20 backdrop-blur-md bg-opacity-90 dark:bg-opacity-90 border-b border-gray-200 dark:border-white/5">
        <button 
          onClick={() => navigate('/')}
          className="text-gray-900 dark:text-white flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back</span>
        </button>
        <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Controle de Presença</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="text-gray-500 hover:text-primary dark:text-[#9db9a6] dark:hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-[24px]">more_vert</span>
          </button>
        </div>
      </div>

      {/* Headline & Context */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-1 rounded text-xs font-semibold bg-primary/20 text-green-700 dark:text-primary uppercase tracking-wide">Quarta-feira</span>
          <span className="text-gray-500 dark:text-gray-400 text-sm">24 Outubro</span>
        </div>
        <div className="flex justify-between items-end">
          <h2 className="text-gray-900 dark:text-white tracking-tight text-[28px] font-bold leading-tight">Treino Tático</h2>
          <button className="text-primary text-sm font-bold hover:underline pb-1">Marcar Todos</button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="px-4 py-4">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {[
            { label: 'Presentes', count: 14, color: 'bg-primary' },
            { label: 'Ausentes', count: 2, color: 'bg-red-500' },
            { label: 'Pendentes', count: 4, color: 'bg-gray-400', opacity: 'opacity-60' }
          ].map((stat) => (
            <div key={stat.label} className={`flex min-w-[140px] flex-1 flex-col gap-1 rounded-2xl p-4 bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-white/5 ${stat.opacity || ''}`}>
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-2 h-2 rounded-full ${stat.color}`}></div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-normal">{stat.label}</p>
              </div>
              <p className="text-gray-900 dark:text-white tracking-tight text-3xl font-bold leading-tight">{stat.count}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 pb-2 sticky top-[72px] z-10 bg-background-light dark:bg-background-dark pt-2">
        <label className="flex flex-col h-12 w-full">
          <div className="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm bg-white dark:bg-surface-dark border border-gray-200 dark:border-transparent transition-all focus-within:ring-2 focus-within:ring-primary/50">
            <div className="text-gray-400 dark:text-[#9db9a6] flex items-center justify-center pl-4 pr-2">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl text-gray-900 dark:text-white focus:outline-0 border-none bg-transparent placeholder:text-gray-400 dark:placeholder:text-[#9db9a6] px-2 text-base font-normal leading-normal" placeholder="Buscar atleta..." />
          </div>
        </label>
      </div>

      {/* Players List */}
      <div className="flex flex-col pb-24 px-4 gap-3 mt-2 overflow-y-auto no-scrollbar">
        {/* List Item 1: Present */}
        <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-3 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm transition-transform active:scale-[0.99]">
          <div className="relative">
            <img src="https://picsum.photos/seed/joao/48/48" className="rounded-full h-12 w-12 border-2 border-primary object-cover" alt="player" />
            <div className="absolute -bottom-1 -right-1 bg-primary text-background-dark text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-surface-dark">GOL</div>
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-gray-900 dark:text-white text-base font-semibold leading-tight truncate">João Silva</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-normal truncate mt-0.5 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-green-500">payments</span> Pago
            </p>
          </div>
          <div className="shrink-0">
            <label className="relative flex h-8 w-14 cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-[#28392e] p-1 transition-colors has-[:checked]:bg-primary">
              <input defaultChecked className="peer sr-only" type="checkbox" />
              <span className="h-6 w-6 rounded-full bg-white shadow-sm transition-all peer-checked:translate-x-6"></span>
            </label>
          </div>
        </div>
        
        {/* List Item 2: Absent */}
        <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-3 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm transition-transform active:scale-[0.99]">
          <div className="relative">
             <img src="https://picsum.photos/seed/pedro/48/48" className="rounded-full h-12 w-12 border-2 border-transparent object-cover" alt="player" />
            <div className="absolute -bottom-1 -right-1 bg-gray-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-surface-dark">ATA</div>
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-gray-900 dark:text-white text-base font-semibold leading-tight truncate">Pedro Santos</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-normal truncate mt-0.5 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-red-400">pending</span> Pendente
            </p>
          </div>
          <div className="shrink-0">
            <label className="relative flex h-8 w-14 cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-[#28392e] p-1 transition-colors has-[:checked]:bg-primary">
              <input className="peer sr-only" type="checkbox" />
              <span className="h-6 w-6 rounded-full bg-white shadow-sm transition-all peer-checked:translate-x-6"></span>
            </label>
          </div>
        </div>

        {/* List Item 5: Absent/Injured */}
        <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-3 rounded-2xl border border-gray-100 dark:border-white/5 shadow-sm transition-transform active:scale-[0.99]">
          <div className="relative">
            <img src="https://picsum.photos/seed/rafael/48/48" className="rounded-full h-12 w-12 border-2 border-transparent grayscale object-cover" alt="player" />
            <div className="absolute -bottom-1 -right-1 bg-gray-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-surface-dark">ATA</div>
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <p className="text-gray-900 dark:text-white text-base font-semibold leading-tight truncate opacity-70">Rafael Costa</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs font-normal truncate mt-0.5 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px] text-gray-500">error</span> Lesionado
            </p>
          </div>
          <div className="shrink-0">
            <label className="relative flex h-8 w-14 cursor-pointer items-center rounded-full border-none bg-gray-200 dark:bg-[#28392e] p-1 transition-colors has-[:checked]:bg-primary">
              <input className="peer sr-only" type="checkbox" />
              <span className="h-6 w-6 rounded-full bg-white shadow-sm transition-all peer-checked:translate-x-6"></span>
            </label>
          </div>
        </div>
      </div>

      {/* Floating Action Button / Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light dark:from-background-dark to-transparent max-w-md mx-auto pointer-events-none pb-20">
        <button className="pointer-events-auto w-full bg-primary text-background-dark font-bold text-lg py-3.5 rounded-xl shadow-[0_4px_14px_rgba(19,236,91,0.4)] active:scale-95 transition-transform flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">save</span>
          Finalizar Chamada
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Attendance;
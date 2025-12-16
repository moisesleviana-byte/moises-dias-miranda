import React from 'react';
import { useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="sticky top-0 z-20 flex items-center bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-black/5 dark:border-white/5">
        <button 
          onClick={() => navigate(-1)}
          className="text-slate-900 dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
        </button>
        <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-10">
          Cadastro de Atleta
        </h2>
      </div>

      {/* Profile Photo Upload */}
      <div className="flex p-6 justify-center w-full">
        <div className="flex flex-col items-center gap-4 relative group cursor-pointer">
          <div className="relative">
            <div className="bg-center bg-no-repeat bg-cover rounded-full h-32 w-32 border-4 border-white/10 bg-[#1c271f] shadow-inner flex items-center justify-center overflow-hidden">
              <span className="material-symbols-outlined text-6xl text-white/20">person</span>
            </div>
            {/* Camera Icon Overlay */}
            <div className="absolute bottom-0 right-0 bg-primary text-background-dark rounded-full p-2 border-4 border-background-dark flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-slate-900 dark:text-white text-xl font-bold leading-tight">Foto de Perfil</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Toque para adicionar</p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-6 px-4 py-2">
        {/* Name */}
        <label className="flex flex-col w-full gap-2">
          <span className="text-slate-900 dark:text-white text-sm font-medium ml-1">Nome Completo</span>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">id_card</span>
            </span>
            <input 
              className="flex w-full min-w-0 resize-none overflow-hidden rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary border-0 bg-white dark:bg-[#1c271f] placeholder:text-slate-400 dark:placeholder:text-slate-500 h-14 pl-12 pr-4 text-base font-normal leading-normal shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all" 
              placeholder="Ex: João Silva" 
              type="text" 
            />
          </div>
        </label>

        {/* Date of Birth */}
        <label className="flex flex-col w-full gap-2">
          <span className="text-slate-900 dark:text-white text-sm font-medium ml-1">Data de Nascimento</span>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">calendar_today</span>
            </span>
            <input 
              className="flex w-full min-w-0 resize-none overflow-hidden rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary border-0 bg-white dark:bg-[#1c271f] placeholder:text-slate-400 dark:placeholder:text-slate-500 h-14 pl-12 pr-4 text-base font-normal leading-normal shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all" 
              inputMode="numeric" 
              placeholder="DD/MM/AAAA" 
              type="text" 
            />
          </div>
        </label>

        {/* Phone */}
        <label className="flex flex-col w-full gap-2">
          <span className="text-slate-900 dark:text-white text-sm font-medium ml-1">Celular / WhatsApp</span>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">call</span>
            </span>
            <input 
              className="flex w-full min-w-0 resize-none overflow-hidden rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary border-0 bg-white dark:bg-[#1c271f] placeholder:text-slate-400 dark:placeholder:text-slate-500 h-14 pl-12 pr-4 text-base font-normal leading-normal shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all" 
              placeholder="(00) 90000-0000" 
              type="tel" 
            />
          </div>
        </label>

        {/* Email */}
        <label className="flex flex-col w-full gap-2">
          <span className="text-slate-900 dark:text-white text-sm font-medium ml-1">E-mail</span>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <span className="material-symbols-outlined text-[20px]">mail</span>
            </span>
            <input 
              className="flex w-full min-w-0 resize-none overflow-hidden rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary border-0 bg-white dark:bg-[#1c271f] placeholder:text-slate-400 dark:placeholder:text-slate-500 h-14 pl-12 pr-4 text-base font-normal leading-normal shadow-sm ring-1 ring-black/5 dark:ring-white/10 transition-all" 
              placeholder="exemplo@email.com" 
              type="email" 
            />
          </div>
        </label>

        {/* Position Selector */}
        <div className="flex flex-col w-full gap-3 mt-2">
          <span className="text-slate-900 dark:text-white text-sm font-medium ml-1">Posição Principal</span>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {/* Active State */}
            <button className="group flex flex-col items-center gap-2 min-w-[80px]">
              <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center shadow-[0_0_15px_rgba(19,236,91,0.4)] transition-transform active:scale-95">
                <span className="material-symbols-outlined text-background-dark text-[32px]">sports_soccer</span>
              </div>
              <span className="text-xs font-bold text-primary">Atacante</span>
            </button>
            {/* Inactive States */}
            {[
              { label: 'Meio', icon: 'handshake' },
              { label: 'Zagueiro', icon: 'shield' },
              { label: 'Goleiro', icon: 'pan_tool' },
              { label: 'Lateral', icon: 'directions_run' }
            ].map((pos) => (
              <button key={pos.label} className="group flex flex-col items-center gap-2 min-w-[80px]">
                <div className="h-16 w-16 rounded-2xl bg-white dark:bg-[#1c271f] ring-1 ring-black/5 dark:ring-white/10 flex items-center justify-center group-hover:ring-primary/50 transition-all active:scale-95">
                  <span className="material-symbols-outlined text-slate-400 text-[28px] group-hover:text-primary transition-colors">{pos.icon}</span>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 group-hover:text-primary transition-colors">{pos.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Footer CTA */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light/95 dark:via-background-dark/95 to-transparent z-10 max-w-md mx-auto right-0">
        <button 
            onClick={() => navigate('/')}
            className="w-full bg-primary text-background-dark h-14 rounded-full font-bold text-lg shadow-[0_0_20px_rgba(19,236,91,0.3)] hover:shadow-[0_0_25px_rgba(19,236,91,0.5)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <span>Finalizar Cadastro</span>
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default Register;
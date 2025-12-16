import React from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const Payments: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-200 dark:border-white/5">
        <button 
          onClick={() => navigate('/')}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-gray-900 dark:text-white" style={{ fontSize: '24px' }}>arrow_back</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center text-gray-900 dark:text-white">Pagamento Mensal</h1>
        <button className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-200 dark:bg-surface-dark border border-gray-300 dark:border-white/10">
          <span className="material-symbols-outlined text-gray-600 dark:text-text-secondary" style={{ fontSize: '24px' }}>person</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-6 p-4 pb-24 overflow-y-auto no-scrollbar">
        {/* Hero Status Card */}
        <div className="@container">
          <div className="relative flex flex-col items-start justify-start rounded-2xl shadow-lg bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 overflow-hidden">
            {/* Background Pattern Image */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-20 pointer-events-none">
              <div className="w-full h-full bg-primary rounded-full blur-3xl transform translate-x-10 -translate-y-10"></div>
            </div>
            <div className="w-full p-6 flex flex-col gap-6 relative z-10">
              <div className="flex justify-between items-start w-full">
                <div>
                  <p className="text-gray-500 dark:text-text-secondary text-sm font-medium mb-1">Mês Atual</p>
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Setembro 2023</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 text-xs font-bold uppercase tracking-wide">
                  <span className="size-2 rounded-full bg-yellow-500 animate-pulse"></span>
                  Pendente
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-gray-400 dark:text-text-secondary text-sm font-normal">Valor da mensalidade</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-medium text-gray-500 dark:text-text-secondary">R$</span>
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">50,00</span>
                </div>
              </div>
              <div className="w-full pt-2">
                <button className="w-full flex cursor-pointer items-center justify-center rounded-full h-12 bg-primary hover:bg-primary-dark transition-all text-background-dark text-base font-bold leading-normal shadow-[0_0_20px_rgba(19,236,91,0.3)] active:scale-95">
                  Pagar Agora
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods Carousel */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">Formas de Pagamento</h3>
            <button className="text-primary text-sm font-medium hover:underline">Gerenciar</button>
          </div>
          <div className="flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 no-scrollbar snap-x">
            {/* PIX Card */}
            <div className="snap-start shrink-0 w-40 p-4 rounded-xl bg-gray-100 dark:bg-surface-dark border border-gray-200 dark:border-white/5 flex flex-col gap-3 group hover:border-primary transition-colors cursor-pointer">
              <div className="size-10 rounded-full bg-white dark:bg-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-gray-900 dark:text-white">qr_code_2</span>
              </div>
              <div>
                <p className="text-gray-900 dark:text-white text-base font-bold">Pix</p>
                <p className="text-gray-500 dark:text-text-secondary text-xs">Instantâneo</p>
              </div>
            </div>
            {/* Credit Card */}
            <div className="snap-start shrink-0 w-40 p-4 rounded-xl bg-gray-100 dark:bg-surface-dark border border-gray-200 dark:border-white/5 flex flex-col gap-3 group hover:border-primary transition-colors cursor-pointer">
              <div className="size-10 rounded-full bg-white dark:bg-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-gray-900 dark:text-white">credit_card</span>
              </div>
              <div>
                <p className="text-gray-900 dark:text-white text-base font-bold">Crédito</p>
                <p className="text-gray-500 dark:text-text-secondary text-xs">•••• 4242</p>
              </div>
            </div>
            {/* Add New */}
            <div className="snap-start shrink-0 w-40 p-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-white/10 flex flex-col items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-gray-400 dark:text-text-secondary">add</span>
              <p className="text-gray-400 dark:text-text-secondary text-sm font-medium">Adicionar</p>
            </div>
          </div>
        </div>

        {/* History List */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">Histórico</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-gray-200 dark:bg-white/10 rounded-full text-xs font-medium text-gray-600 dark:text-white cursor-pointer hover:bg-gray-300 dark:hover:bg-white/20 transition">2023</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {/* History Item: Paid */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[20px]">check</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-gray-900 dark:text-white font-bold text-base">Agosto 2023</p>
                  <p className="text-gray-500 dark:text-text-secondary text-xs">Pago em 05/08</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-900 dark:text-white font-bold">R$ 50,00</p>
                <span className="text-xs text-primary font-medium">Pago</span>
              </div>
            </div>
            {/* History Item: Paid */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-[20px]">check</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-gray-900 dark:text-white font-bold text-base">Julho 2023</p>
                  <p className="text-gray-500 dark:text-text-secondary text-xs">Pago em 10/07</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-900 dark:text-white font-bold">R$ 50,00</p>
                <span className="text-xs text-primary font-medium">Pago</span>
              </div>
            </div>
            {/* History Item: Overdue */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 shadow-sm opacity-60">
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-red-500 text-[20px]">close</span>
                </div>
                <div className="flex flex-col">
                  <p className="text-gray-900 dark:text-white font-bold text-base">Junho 2023</p>
                  <p className="text-gray-500 dark:text-text-secondary text-xs">Falta Justificada</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-500 dark:text-gray-400 font-bold line-through">R$ 50,00</p>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Isento</span>
              </div>
            </div>
          </div>
        </div>
        <div className="h-5"></div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Payments;
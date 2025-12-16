import React from 'react';
import { Link } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const features = [
  {
    title: 'Cadastro',
    icon: 'person_add',
    path: '/register',
    color: 'bg-blue-500',
    desc: 'Novo atleta'
  },
  {
    title: 'Pagamentos',
    icon: 'payments',
    path: '/payments',
    color: 'bg-green-500',
    desc: 'Mensalidades'
  },
  {
    title: 'Avaliação',
    icon: 'star',
    path: '/evaluation',
    color: 'bg-yellow-500',
    desc: 'Pós-jogo'
  },
  {
    title: 'Sorteio',
    icon: 'casino',
    path: '/draw',
    color: 'bg-purple-500',
    desc: 'Formar times'
  },
  {
    title: 'Presença',
    icon: 'fact_check',
    path: '/attendance',
    color: 'bg-red-500',
    desc: 'Lista de chamada'
  },
  {
    title: 'Táticas',
    icon: 'tactic',
    path: '/tactics',
    color: 'bg-indigo-500',
    desc: 'Prancheta'
  },
];

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col h-full min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <div className="p-6 pb-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-background-dark">
                <span className="material-symbols-outlined text-3xl">sports_soccer</span>
             </div>
             <div>
               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">FutApp</h1>
               <p className="text-sm text-gray-500 dark:text-gray-400">Gerencie seu time</p>
             </div>
          </div>
          <button className="w-10 h-10 rounded-full bg-surface-dark/5 dark:bg-white/10 flex items-center justify-center text-gray-900 dark:text-white">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 px-4 pb-24 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-2 gap-4">
          {features.map((feature, idx) => (
            <Link 
              key={idx} 
              to={feature.path}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark p-4 border border-gray-100 dark:border-white/5 shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <div className={`w-12 h-12 rounded-full ${feature.color} bg-opacity-20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <span className={`material-symbols-outlined text-2xl text-${feature.color.replace('bg-', '')}`}>{feature.icon}</span>
              </div>
              <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-1">{feature.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400">{feature.desc}</p>
              
              {/* Hover Effect */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
            </Link>
          ))}
        </div>
        
        {/* Next Match Card */}
        <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 p-5 relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <span className="bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded">PRÓXIMO JOGO</span>
                    <span className="text-primary font-medium text-sm">Quarta, 20:00</span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                             <img key={i} src={`https://picsum.photos/seed/${i+50}/40/40`} className="w-8 h-8 rounded-full border-2 border-background-dark" alt="player" />
                        ))}
                        <div className="w-8 h-8 rounded-full bg-surface-dark border-2 border-white/10 flex items-center justify-center text-xs text-white font-bold">+12</div>
                    </div>
                    <span className="text-gray-900 dark:text-white font-medium text-sm">Confirmados</span>
                </div>
                <button className="w-full bg-primary text-background-dark font-bold py-2.5 rounded-xl text-sm">
                    Ver Detalhes
                </button>
             </div>
             <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
                 <span className="material-symbols-outlined text-[120px]">sports_soccer</span>
             </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Dashboard;
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  const getLinkClass = (route: string) => {
    const isActive = path === route;
    return `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'opacity-50 text-gray-900 dark:text-white hover:opacity-80'}`;
  };

  const getIconClass = (route: string) => {
    const isActive = path === route;
    return `material-symbols-outlined ${isActive ? 'fill-current' : ''}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-white/10 px-6 py-3 flex justify-between items-center z-50">
      <Link to="/" className={getLinkClass('/')}>
        <span className={getIconClass('/')}>home</span>
        <span className="text-[10px] font-medium">Início</span>
      </Link>
      
      <Link to="/attendance" className={getLinkClass('/attendance')}>
        <span className={getIconClass('/attendance')}>sports_soccer</span>
        <span className="text-[10px] font-medium">Jogos</span>
      </Link>
      
      <Link to="/payments" className={getLinkClass('/payments')}>
        <span className={getIconClass('/payments')}>payments</span>
        <span className="text-[10px] font-medium">Pagamentos</span>
      </Link>
      
      <Link to="/tactics" className={getLinkClass('/tactics')}>
        <span className={getIconClass('/tactics')}>tactic</span>
        <span className="text-[10px] font-medium">Táticas</span>
      </Link>
    </div>
  );
};

export default BottomNav;
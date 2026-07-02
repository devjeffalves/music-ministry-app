import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CalendarDays, ListMusic, Users, Mic2 } from 'lucide-react';

const MobileTabBar: React.FC = () => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-[#0B0F19]/95 backdrop-blur-xl border-t border-slate-800 flex justify-around items-center p-3 md:hidden z-50">
            <NavLink to="/" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'}`}>
                <Home size={22} />
                <span className="text-[10px] font-medium">Início</span>
            </NavLink>
            <NavLink to="/schedule" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'}`}>
                <CalendarDays size={22} />
                <span className="text-[10px] font-medium">Escalas</span>
            </NavLink>
            <NavLink to="/repertoire" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'}`}>
                <ListMusic size={22} />
                <span className="text-[10px] font-medium">Repertório</span>
            </NavLink>
            <NavLink to="/musicians" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'}`}>
                <Users size={22} />
                <span className="text-[10px] font-medium">Músicos</span>
            </NavLink>
            <NavLink to="/detector" className={({isActive}) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-violet-400' : 'text-slate-400 hover:text-slate-200'}`}>
                <Mic2 size={22} />
                <span className="text-[10px] font-medium">Detector</span>
            </NavLink>
        </nav>
    );
};

export default MobileTabBar;

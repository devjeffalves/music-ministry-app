import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { auth } from "../config/firebase";
import {
    Music,
    Home,
    CalendarDays,
    ListMusic,
    Users,
    Mic2,
    Settings,
    UserCircle,
    LogOut,
    ChevronDown,
    Sun,
    Moon,
} from "lucide-react";

const Header: React.FC = () => {
    const navigate = useNavigate();
    const { userProfile, isAdmin } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        const root = window.document.documentElement;
        if (darkMode) root.classList.add("dark");
        else root.classList.remove("dark");
    }, [darkMode]);

    const handleLogout = async () => {
        await auth.signOut();
    };

    const baseClasses =
        "flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all text-sm";

    const inactiveClasses =
        "text-slate-300 hover:text-white hover:bg-slate-700/40 dark:text-slate-400 dark:hover:text-white transform hover:scale-105";

    const activeClasses =
        "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg hover:shadow-glow";

    // Pega as iniciais do email
    const shortName = userProfile?.email ? userProfile.email.split('@')[0] : "Perfil";

    return (
        <header className="glass-effect rounded-2xl shadow-2xl border border-slate-700/50 bg-linear-to-r from-slate-900/60 via-slate-800/60 to-slate-900/60 dark:bg-linear-to-r dark:from-slate-800/60 dark:via-slate-700/60 dark:to-slate-800/60 backdrop-blur-xl px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 transition-all duration-500 mb-6">
            
            {/* --- Logo --- */}
            <div className="flex items-center gap-3">
                <div className="p-2 bg-linear-to-br from-violet-500/40 to-purple-600/30 rounded-2xl border border-violet-500/30 shadow-neon">
                    <Music className="text-violet-400" size={28} />
                </div>
                <div>
                    <h1 className="text-lg md:text-xl font-bold text-white dark:text-slate-100 tracking-wide cursor-pointer" onClick={() => navigate("/")}>
                        Ministério Musical
                    </h1>
                    <p className="text-xs text-slate-400 dark:text-slate-300/70">
                        Louvor, harmonia e inspiração diária 🎶
                    </p>
                </div>
            </div>

            {/* --- Navbar Premium --- */}
            <nav className="hidden md:flex justify-center overflow-x-auto bg-linear-to-r from-slate-800/50 via-slate-700/40 to-slate-800/50 dark:from-slate-700/50 dark:via-slate-600/40 dark:to-slate-700/50 rounded-2xl px-3 py-2 shadow-inner border border-slate-700/40 backdrop-blur-md transition-all duration-500">
                <div className="flex space-x-2">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                        }
                    >
                        <Home size={20} className="transition-all hover:text-yellow-400" />
                        <span>Início</span>
                    </NavLink>

                    <NavLink
                        to="/schedule"
                        className={({ isActive }) =>
                            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                        }
                    >
                        <CalendarDays size={20} className="transition-all hover:text-emerald-400" />
                        <span>Escalas</span>
                    </NavLink>

                    <NavLink
                        to="/repertoire"
                        className={({ isActive }) =>
                            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                        }
                    >
                        <ListMusic size={20} className="transition-all hover:text-cyan-400" />
                        <span>Repertório</span>
                    </NavLink>

                    <NavLink
                        to="/musicians"
                        className={({ isActive }) =>
                            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                        }
                    >
                        <Users size={20} className="transition-all hover:text-cyan-400" />
                        <span>Músicos</span>
                    </NavLink>

                    <NavLink
                        to="/detector"
                        className={({ isActive }) =>
                            `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                        }
                    >
                        <Mic2 size={20} className="transition-all hover:text-rose-400" />
                        <span>Detector</span>
                    </NavLink>
                </div>
            </nav>

            {/* --- Perfil e Tema --- */}
            <div className="relative flex items-center gap-3">
                {/* Toggle do tema */}
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 bg-slate-800/50 dark:bg-slate-700/50 hover:bg-slate-700/70 rounded-full border border-slate-600 transition-all duration-300"
                    title={darkMode ? "Modo claro" : "Modo escuro"}
                >
                    {darkMode ? (
                        <Sun size={18} className="text-yellow-400 transition-transform rotate-0 hover:rotate-180" />
                    ) : (
                        <Moon size={18} className="text-slate-800 transition-transform rotate-0 hover:rotate-180" />
                    )}
                </button>

                {/* Perfil Dropdown */}
                <div className="relative z-50">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex items-center gap-2 bg-linear-to-r from-slate-800/40 to-slate-700/40 px-3 py-1.5 rounded-2xl border border-slate-700/50 cursor-pointer hover:bg-slate-700/60 shadow-glow transition-all duration-300"
                    >
                        <UserCircle className="text-violet-400" size={24} />
                        <div className="flex flex-col items-start hidden sm:flex">
                           <span className="text-slate-200 text-sm font-medium leading-none">{shortName}</span>
                           <span className="text-[10px] text-violet-300 tracking-wider uppercase mt-1">{isAdmin ? "Admin" : "Membro"}</span>
                        </div>
                        <ChevronDown
                            size={16}
                            className={`text-slate-400 transition-transform duration-300 ${menuOpen ? "rotate-180" : "rotate-0"}`}
                        />
                    </button>

                    {menuOpen && (
                        <div className="absolute right-0 mt-2 w-44 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn z-50">
                            
                            {isAdmin && (
                                <NavLink
                                    to="/users"
                                    className="flex items-center gap-2 px-4 py-3 text-sm text-slate-200 hover:bg-purple-700/60 transition-all text-left"
                                >
                                    <Users size={16} className="text-purple-400" />
                                    Gerenciar Usuários
                                </NavLink>
                            )}
                            
                            <button
                                className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-200 hover:bg-red-700/60 transition-all text-left"
                                onClick={handleLogout}
                            >
                                <LogOut size={16} className="text-red-400" />
                                Sair
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;

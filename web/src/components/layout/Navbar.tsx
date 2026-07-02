// import React from "react";
// import { Link } from "react-router-dom";

// const Navbar: React.FC = () => {
//     return (
//         <nav className="bg-indigo-800 text-white p-4 flex space-x-4">
//             <Link to="/" className="hover:text-indigo-200 transition">Home</Link>
//             <Link to="/musicians" className="hover:text-indigo-200 transition">Musicians</Link>
//             <Link to="/repertoire" className="hover:text-indigo-200 transition">Repertoire</Link>
//             <Link to="/schedule" className="hover:text-indigo-200 transition">Schedule</Link>
//         </nav>
//     );
// };

// export default Navbar;

// import React from "react";
// import { NavLink } from "react-router-dom";

// const Navbar: React.FC = () => {
//     const baseClasses =
//         "px-4 py-3 rounded-lg font-medium transition-all text-sm";
//     const inactiveClasses =
//         "text-slate-300 hover:text-white hover:bg-slate-700/50";
//     const activeClasses =
//         "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg";

//     return (
//         <nav className="flex justify-center mb-10 overflow-x-auto">
//             <div className="glass-effect rounded-xl shadow-2xl p-1 flex min-w-max">
//                 <NavLink
//                     to="/"
//                     className={({ isActive }) =>
//                         `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
//                     }
//                 >
//                     🏠 Início
//                 </NavLink>

//                 <NavLink
//                     to="/schedule"
//                     className={({ isActive }) =>
//                         `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
//                     }
//                 >
//                     📅 Escalas
//                 </NavLink>

//                 <NavLink
//                     to="/repertoire"
//                     className={({ isActive }) =>
//                         `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
//                     }
//                 >
//                     🎼 Repertório
//                 </NavLink>

//                 <NavLink
//                     to="/musicians"
//                     className={({ isActive }) =>
//                         `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
//                     }
//                 >
//                     👥 Músicos
//                 </NavLink>

//                 <NavLink
//                     to="/detector"
//                     className={({ isActive }) =>
//                         `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
//                     }
//                 >
//                     🎤 Detector
//                 </NavLink>
//             </div>
//         </nav>
//     );
// };

// export default Navbar;


import React from "react";
import { NavLink } from "react-router-dom";
import {
    Home,
    CalendarDays,
    Music2,
    Users,
    Mic2,
} from "lucide-react"; // ícones modernos e minimalistas

const Navbar: React.FC = () => {
    const baseClasses =
        "flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-all duration-300 text-sm";
    const inactiveClasses =
        "text-slate-300 hover:text-white hover:bg-slate-800/60 hover:shadow-md";
    const activeClasses =
        "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg scale-[1.02]";

    return (
        <nav className="w-full flex justify-center mt-4 mb-8">
            <div className="glass-effect flex gap-2 px-3 py-2 rounded-2xl shadow-2xl border border-slate-700/40 backdrop-blur-md">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                    }
                >
                    <Home size={18} />
                    <span>Início</span>
                </NavLink>

                <NavLink
                    to="/schedule"
                    className={({ isActive }) =>
                        `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                    }
                >
                    <CalendarDays size={18} />
                    <span>Escalas</span>
                </NavLink>

                <NavLink
                    to="/repertoire"
                    className={({ isActive }) =>
                        `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                    }
                >
                    <Music2 size={18} />
                    <span>Repertório</span>
                </NavLink>

                <NavLink
                    to="/musicians"
                    className={({ isActive }) =>
                        `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                    }
                >
                    <Users size={18} />
                    <span>Músicos</span>
                </NavLink>

                <NavLink
                    to="/detector"
                    className={({ isActive }) =>
                        `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
                    }
                >
                    <Mic2 size={18} />
                    <span>Detector</span>
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;

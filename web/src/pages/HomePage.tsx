
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Users,
    ListMusic,
    Mic2,
} from "lucide-react";

import Header from "../components/Header";
import QuickActionButton from "../components/dashboard/QuickActionButton";
import DevotionalSection from "../components/DevotionalSection";
import Announcements from "../components/Announcements";
import DashboardCardsSection from "../components/DashboardCardsSection";
import UpcomingSchedules from "../components/dashboard/UpcomingSchedules";


const HomePage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="p-4 md:p-8">
            <Header />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 pt-5">

                {/* Sidebar com DashboardCards */}
                <div className="lg:col-span-1 flex flex-col gap-6 pt-2">
                    <DashboardCardsSection />
                </div>


                {/* Conteúdo principal */}
                <div className="lg:col-span-4 flex flex-col gap-4 pt-2">
                    {/* Ações rápidas */}
                    <div className="glass-effect rounded-xl shadow-2xl p-2 border border-slate-700/50">
                        <h3 className="text-xl font-bold">⚡Ações Rápidas</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                            <QuickActionButton
                                icon={<CalendarDays size={18} />}
                                label="Nova Escala"
                                gradient="bg-gradient-to-r from-violet-600 to-purple-600"
                                onClick={() => navigate("/schedule", { state: { openModal: true } })}
                            />
                            <QuickActionButton
                                icon={<Users size={18} />}
                                label="Novo Integrante"
                                gradient="bg-gradient-to-r from-purple-600 to-pink-600"
                                onClick={() => navigate("/musicians", { state: { openModal: true } })}
                            />
                            <QuickActionButton
                                icon={<ListMusic size={18} />}
                                label="Nova Música"
                                gradient="bg-gradient-to-r from-cyan-400 to-teal-600"
                                onClick={() => navigate("/repertoire", { state: { openModal: true } })}
                            />
                            <QuickActionButton
                                icon={<Mic2 size={18} />}
                                label="Detectar Tom"
                                gradient="bg-gradient-to-r from-yellow-500 to-orange-600"
                                onClick={() => navigate("/detector")}
                            />
                        </div>
                    </div>

                    <DevotionalSection />


                    {/* Agrupando Avisos e Próximas Escalas lado a lado */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <UpcomingSchedules />
                        <Announcements />


                    </div>



                </div>
            </div>
        </div>
    );
};

export default HomePage;

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { CalendarDays, Plus } from "lucide-react";
import Button from "../components/ui/Button";
import { ScheduleFormModal } from "../components/ScheduleForm";
import { Schedule } from "../types/schedule";
import { getSchedules, createSchedule, updateSchedule, deleteSchedule } from "../api/schedulesApi";
import { getMusicians } from "../api/musiciansApi";
import { getRepertoire } from "../api/repertoireApi";
import { Musician } from "../types/musician";
import { Repertoire } from "../types/repertoire";
import Header from "../components/Header";
import QuickActionButton from "../components/dashboard/QuickActionButton";
import { useAuth } from "../contexts/AuthContext";

const SchedulesPage: React.FC = () => {
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [editingSchedule, setEditingSchedule] = useState<Schedule | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [musicians, setMusicians] = useState<Musician[]>([]);
    const [repertoire, setRepertoire] = useState<Repertoire[]>([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const { isAdmin } = useAuth();

    useEffect(() => {
        if (location.state?.openModal) {
            setShowForm(true);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    useEffect(() => {
        (async () => {
            try {
                const [scheds, mus, rep] = await Promise.all([
                    getSchedules(),
                    getMusicians(),
                    getRepertoire(),
                ]);

                setSchedules(
                    scheds.map(s => ({
                        ...s,
                        musicians: s.musicians || [],
                        repertoire: s.repertoire || [],
                    }))
                );
                setMusicians(mus);
                setRepertoire(rep);
            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const handleSave = async (schedule: Schedule) => {
        try {
            if (schedule.id) {
                const updated = await updateSchedule(schedule);
                setSchedules(prev => prev.map(s => (s.id === updated.id ? updated : s)));
            } else {
                const created = await createSchedule(schedule);
                setSchedules(prev => [...prev, created]);
            }
            setShowForm(false);
            setEditingSchedule(null);
        } catch (error) {
            console.error("Erro ao salvar escala:", error);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteSchedule(id);
            setSchedules(prev => prev.filter(s => s.id !== id));
        } catch (error) {
            console.error("Erro ao deletar escala:", error);
        }
    };

    return (
        <div className="p-4 md:p-8">
            <Header />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Escalas e Eventos</h2>
                {isAdmin && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                        <QuickActionButton
                            icon={<CalendarDays size={18} />}
                            label="Nova Escala"
                            gradient="bg-gradient-to-r from-violet-600 to-purple-600"
                            onClick={() => setShowForm(true)}
                        />
                    </div>
                )}
            </div>

            {showForm && (
                <ScheduleFormModal
                    isOpen={showForm}
                    onClose={() => {
                        setShowForm(false);
                        setEditingSchedule(null);
                    }}
                    onSubmit={handleSave}
                    availableMusicians={musicians}
                    availableRepertoire={repertoire}
                    editingSchedule={editingSchedule}
                />
            )}

            {loading ? (
                <p className="text-gray-400">Loading schedules...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    {schedules.length === 0 ? (
                        <p className="text-gray-400 col-span-full">Nenhuma escala cadastrada.</p>
                    ) : (
                        schedules.map((s, index) => (
                            <div
                                key={s.id ? `schedule-${s.id}` : `schedule-${index}`}
                                className="bg-slate-800/40 border border-slate-600 rounded-lg p-4 cursor-pointer hover:bg-slate-700/50 transition-all"
                            >
                                <h2 className="font-semibold text-lg">{s.title || "Sem título"}</h2>
                                <p className="text-sm text-gray-400">
                                    {s.date || "Data não definida"} às {s.time || "Horário não definido"}
                                </p>
                                <p className="text-sm text-gray-400">Local: {s.location || "Não informado"}</p>
                                <p className="text-sm text-gray-400">Ministério: {s.ministry || "Não informado"}</p>
                                {s.repertoire?.length > 0 && (
                                    <p className="text-sm text-green-400 mt-1">
                                        🎵 Repertório: {s.repertoire.map(r => r.title).join(", ")}
                                    </p>
                                )}
                                {s.musicians?.length > 0 && (
                                    <p className="text-sm text-blue-400 mt-1">
                                        🎤 Músicos: {s.musicians.map(m => m.name).join(", ")}
                                    </p>
                                )}
                                {isAdmin && (
                                    <div className="absolute top-4 right-4 flex gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setEditingSchedule(s);
                                                setShowForm(true);
                                            }}
                                            className="text-slate-400 hover:text-emerald-400 transition-colors p-2 bg-slate-800/50 rounded-lg"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if(s.id) handleDelete(s.id);
                                            }}
                                            className="text-slate-400 hover:text-red-400 transition-colors p-2 bg-slate-800/50 rounded-lg"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default SchedulesPage;

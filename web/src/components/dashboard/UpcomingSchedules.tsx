import React, { useEffect, useState } from "react";
import { CalendarDays, MapPin, Users, Music2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getSchedules } from "../../api/schedulesApi";
import { Schedule } from "../../types/schedule";
import LoadingSpinner from "../ui/LoadingSpinner";

const UpcomingSchedules: React.FC = () => {
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSchedules = async () => {
            try {
                const data = await getSchedules();
                const now = new Date();
                const next7Days = new Date();
                next7Days.setDate(now.getDate() + 7);

                // ⚙️ Ajuste principal: forçar a interpretação local da data
                const upcoming = data.filter((item) => {
                    const date = new Date(`${item.date}T00:00:00`);
                    return date >= now && date <= next7Days;
                });

                // Ordena por data
                const sorted = upcoming.sort(
                    (a, b) =>
                        new Date(`${a.date}T00:00:00`).getTime() -
                        new Date(`${b.date}T00:00:00`).getTime()
                );

                setSchedules(sorted);
            } catch (error) {
                console.error("Erro ao buscar escalas:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSchedules();
    }, []);

    return (
        <div className="glass-effect rounded-xl shadow-2xl p-4 sm:p-6 border border-slate-700/50 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <CalendarDays size={20} /> Escala Semanal
                </h3>
                <button
                    onClick={() => navigate("/schedule")}
                    className="text-cyan-400 hover:text-cyan-300 text-sm"
                >
                    Ver todas →
                </button>
            </div>

            {loading ? (
                <LoadingSpinner text="Buscando próximas escalas..." />
            ) : schedules.length === 0 ? (
                <div className="text-slate-300 text-sm">Nenhuma escala agendada</div>
            ) : (
                <div className="flex flex-col gap-4">
                    {schedules.map((schedule) => (
                        <div
                            key={schedule.id}
                            onClick={() => navigate(`/schedule/${schedule.id}`)}
                            className="p-4 rounded-lg border border-slate-700/30 hover:border-cyan-500/40 hover:bg-slate-800/40 transition-all cursor-pointer"
                        >
                            {/* Cabeçalho em linha */}
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-2 text-sm">
                                <h4 className="text-lg font-semibold text-white shrink-0">
                                    {schedule.title}
                                </h4>

                                <span className="text-slate-400 shrink-0">
                                    {new Date(`${schedule.date}T00:00:00`).toLocaleDateString("pt-BR", {
                                        weekday: "short",
                                        day: "2-digit",
                                        month: "short",
                                    })}
                                </span>

                                <p className="text-gray-400">
                                    <span className="font-medium text-slate-300">Local:</span>{" "}
                                    {schedule.location || "Não informado"}
                                </p>

                                <p className="text-gray-400">
                                    <span className="font-medium text-slate-300">Ministério:</span>{" "}
                                    {schedule.ministry || "Não informado"}
                                </p>

                                {schedule.repertoire?.length > 0 && (
                                    <p className="text-green-400">
                                        🎵 {schedule.repertoire.map((r) => r.title).join(", ")}
                                    </p>
                                )}

                                {schedule.musicians?.length > 0 && (
                                    <p className="text-blue-400">
                                        🎤 {schedule.musicians.map((m) => m.name).join(", ")}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

            )}
        </div>
    );
};

export default UpcomingSchedules;
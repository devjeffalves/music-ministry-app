import React, { useEffect, useState } from "react";
import { CalendarDays, Users, ListMusic, Mic2 } from "lucide-react";
import DashboardCard from "./dashboard/DashboardCard";
import { getSchedules } from "../api/schedulesApi";
import { getMusicians } from "../api/musiciansApi";
import { getRepertoire } from "../api/repertoireApi";

interface NextSchedule {
  title: string;
  ministry: string;
  location?: string;
  date: string;
}

const DashboardCardsSection: React.FC = () => {
  const [counts, setCounts] = useState({
    schedules: 0,
    musicians: 0,
    repertoire: 0,
  });

  const [loading, setLoading] = useState(true);
  const [nextSchedule, setNextSchedule] = useState<NextSchedule | null>(null);
  const [daysUntilNextSchedule, setDaysUntilNextSchedule] = useState<number>(0);


  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [schedulesData, musiciansData, repertoireData] = await Promise.all([
          getSchedules(),
          getMusicians(),
          getRepertoire(),
        ]);

        setCounts({
          schedules: schedulesData.length,
          musicians: musiciansData.length,
          repertoire: repertoireData.length,
        });

        // Localiza a próxima escala futura
        if (schedulesData.length > 0) {
          const today = new Date();

          const upcoming = schedulesData
            .filter((s: any) => new Date(s.date) >= today)
            .sort(
              (a: any, b: any) =>
                new Date(a.date).getTime() - new Date(b.date).getTime()
            );

          if (upcoming.length > 0) {
            const next = upcoming[0];
            const nextDate = new Date(next.date);

            // Calcula dias restantes
            const diffTime = nextDate.getTime() - today.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            setNextSchedule({
              title: next.title || "Escala sem título",
              ministry: next.ministry || "Igreja não informada",
              location: next.location || "Local não informado",
              date: next.date,
            });

            setDaysUntilNextSchedule(diffDays);
          }
        }
      } catch (error) {
        console.error("Erro ao buscar dados do dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div className="lg:col-span-1 flex flex-col gap-4">
      <DashboardCard
        icon={<CalendarDays size={24} className="text-emerald-400" />}
        // 🧮 Exibe "2 d" ou "Hoje" no lugar do count
        value={
          loading
            ? "--"
            : nextSchedule
              ? daysUntilNextSchedule === 0
                ? "Hoje"
                : `${daysUntilNextSchedule} d`
              : "--"
        }
        label="Próxima Escala"
        color={
          daysUntilNextSchedule <= 1
            ? "text-red-400"
            : daysUntilNextSchedule <= 3
              ? "text-yellow-400"
              : "text-emerald-400"
        }

        border="border-emerald-500/30"
        subText={
          loading
            ? "Carregando..."
            : nextSchedule
              ? `${nextSchedule.title} — ${nextSchedule.ministry || "Ministério não informado"} • ${nextSchedule.location || "Local não informado"
              }`
              : "Nenhuma escala agendada"
        }
        route="/schedule"
      />


      <DashboardCard
        icon={<Users size={24} className="text-purple-400" />}
        value={loading ? "0" : counts.musicians.toString()}
        label="Integrantes"
        color="text-purple-400"
        border="border-purple-500/30"

        route="/musicians"
      />

      <DashboardCard
        icon={<ListMusic size={24} className="text-cyan-400" />}
        value={loading ? "0" : counts.repertoire.toString()}
        label="Músicas no Repertório"
        color="text-cyan-400"
        border="border-cyan-500/30"


        route="/repertoire"
      />

      <DashboardCard
        icon={<Mic2 size={24} className="text-yellow-400" />}
        value="AI"
        label="Detector"
        color="text-yellow-400"
        border="border-yellow-500/30"
        subText="Detectar tons"
        route="/detector"
      />
    </div>
  );
};

export default DashboardCardsSection;

// import React, { useState } from "react";
// import { motion } from "framer-motion";

// const Announcements = () => {
//     const [announcements, setAnnouncements] = useState([]);
//     const [showForm, setShowForm] = useState(false);
//     const [newAnnouncement, setNewAnnouncement] = useState("");

//     const handleAddAnnouncement = () => {
//         if (!newAnnouncement.trim()) return;
//         setAnnouncements([...announcements, newAnnouncement]);
//         setNewAnnouncement("");
//         setShowForm(false);
//     };

//     return (

//         <div className="glass-effect rounded-xl shadow-2xl p-6 border border-slate-700/50 text-white">


//             <div className=" flex justify-between items-center mb-2">
//                 <h3 className="text-xl font-bold">📢 Avisos </h3>
//                 <button
//                     onClick={() => setShowForm(!showForm)}
//                     className="text-orange-400 hover:text-orange-300 text-sm"
//                 >
//                     + Novo Aviso
//                 </button>
//             </div>

//             {showForm && (
//                 <div className="mb-2">
//                     <textarea
//                         value={newAnnouncement}
//                         onChange={(e) => setNewAnnouncement(e.target.value)}
//                         placeholder="Descreva o aviso..."
//                         className="w-full p-2 rounded-lg bg-slate-800 text-slate-200 mb-2 resize-none"
//                     />
//                     <button
//                         onClick={handleAddAnnouncement}
//                         className="px-3 py-2 bg-orange-500 hover:bg-orange-600 rounded-lg text-white text-sm"
//                     >
//                         Save
//                     </button>
//                 </div>
//             )}

//             <div className="space-y-3 max-h-64 overflow-y-auto ">
//                 {announcements.length === 0 ? (
//                     <p className="text-slate-400 text-sm">Nenhum aviso registrado.</p>
//                 ) : (
//                     announcements.map((msg, index) => (
//                         <div
//                             key={index}
//                             className="bg-slate-800/60 border border-slate-600/40 p-3 rounded-lg text-slate-200"
//                         >
//                             {msg}
//                         </div>
//                     ))
//                 )}
//             </div>
//         </div>

//     );
// };

// export default Announcements;
import React, { useState, useEffect } from "react";
import apiClient from "../services/apiClient";
import AnnouncementModal from "../modals/AnnouncementModal";
import AnnouncementForm from "./AnnoucementForm";
import { Announcement } from "../types/announcement";
import { Megaphone, Plus } from "lucide-react";
import LoadingSpinner from "./ui/LoadingSpinner";

const Announcements: React.FC = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const res = await apiClient.get("/announcements");
                setAnnouncements(res.data);
            } catch (error) {
                console.error("Error fetching announcements:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnnouncements();
    }, []);

    const handleAdd = async (data: Announcement) => {
        try {
            const res = await apiClient.post("/announcements", data);
            setAnnouncements([...announcements, res.data]);
        } catch (error) {
            console.error("Error adding announcement:", error);
        }
    };

    const getImportanceColor = (importance: string) => {
        return importance === "Importante" ? "text-red-400" : "text-slate-300";
    };

    return (
        <div className="glass-effect rounded-xl shadow-2xl p-4 sm:p-6 border border-slate-700/50 flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                    <Megaphone className="text-pink-400" size={24} /> Avisos
                </h3>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg shadow hover:opacity-90"
                >
                    <Plus size={18} /> Criar Aviso
                </button>
            </div>

            {loading ? (
                <LoadingSpinner text="Buscando avisos importantes..." />
            ) : announcements.length === 0 ? (
                <p className="text-slate-400">No announcements yet.</p>
            ) : (
                <div className="flex flex-col gap-4">
                    {announcements.map((a) => (
                        <div
                            key={a.id}
                            className={`p-4 rounded-lg border border-slate-700/30 hover:border-cyan-500/40 hover:bg-slate-800/40 transition-all cursor-pointer`}
                        >
                            <h3
                                className={`font-semibold text-lg ${getImportanceColor(
                                    (a as any).importance
                                )}`}
                            >
                                {a.title}
                            </h3>
                            <p className="text-sm text-slate-400">
                                📅 {a.date} ⏰ {a.time}
                            </p>
                            <p className="text-sm text-slate-400">📍 {a.address}</p>
                            {a.notes && (
                                <p className="text-sm text-slate-400 mt-2">{a.notes}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <AnnouncementModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <AnnouncementForm
                    onSubmit={handleAdd}
                    onClose={() => setIsModalOpen(false)}
                />
            </AnnouncementModal>
        </div>
    );
};

export default Announcements;

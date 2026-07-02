// import React, { useState, useEffect } from "react";
// import apiClient from "../services/apiClient";
// import { Musician } from "../types/musician";
// import MusicianModal from "../modals/MusicianModal";

// const MusiciansPage: React.FC = () => {
//     const [musicians, setMusicians] = useState<Musician[]>([]);
//     const [showModal, setShowModal] = useState(false);

//     useEffect(() => {
//         const fetchMusicians = async () => {
//             try {
//                 const res = await apiClient.get("/musicians");
//                 setMusicians(res.data);
//             } catch (err) {
//                 console.error(err);
//             }
//         };
//         fetchMusicians();
//     }, []);

//     const handleSave = async (musician: Musician) => {
//         try {
//             const res = await apiClient.post("/musicians", musician);
//             setMusicians([...musicians, res.data]);
//             setShowModal(false);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     return (
//         <div className="p-6 bg-gray-50 min-h-screen">
//             <h1 className="text-3xl font-bold mb-4 text-indigo-700">Musicians</h1>
//             <button
//                 onClick={() => setShowModal(true)}
//                 className="px-4 py-2 bg-indigo-600 text-white rounded mb-6 hover:bg-indigo-700 transition-all"
//             >
//                 + Add Musician
//             </button>

//             <ul className="space-y-3">
//                 {musicians.map((m) => (
//                     <li key={m.id} className="bg-white border rounded-lg p-4 shadow-sm">
//                         <strong>{m.name}</strong> — {m.instrument}
//                     </li>
//                 ))}
//             </ul>

//             {showModal && (
//                 <MusicianModal
//                     isOpen={showModal}
//                     onClose={() => setShowModal(false)}
//                     onSave={handleSave}
//                 />
//             )}
//         </div>
//     );
// };

// export default MusiciansPage;

// import React, { useState, useEffect } from "react";
// import apiClient from "../services/apiClient";
// import { Musician } from "../types/musician";
// import Header from "../components/Header";



// const MusiciansPage: React.FC = () => {
//     const [musicians, setMusicians] = useState<Musician[]>([]);
//     const [showModal, setShowModal] = useState(false);

//     useEffect(() => {
//         const fetchMusicians = async () => {
//             try {
//                 const res = await apiClient.get("/musicians");
//                 setMusicians(res.data);
//             } catch (err) {
//                 console.error("Error fetching musicians:", err);
//             }
//         };
//         fetchMusicians();
//     }, []);

//     const handleAddMusician = async (musician: Musician) => {
//         try {
//             const res = await apiClient.post("/musicians", musician);
//             setMusicians([...musicians, res.data]);
//         } catch (err) {
//             console.error("Error saving musician:", err);
//         }
//     };

//     return (
//         <div className="min-h-full bg-linear-to-br from-slate-900 via-purple-800 to-slate-900 text-white p-10">
//             <Header />


//             <button
//                 onClick={() => setShowModal(true)}
//                 className="mb-6 px-4 py-2 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg shadow hover:opacity-90"
//             >
//                 + Novo Integrante
//             </button>

//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {musicians.map((m) => (
//                     <div
//                         key={m.id}
//                         className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:bg-slate-700/60 transition"
//                     >
//                         <h3 className="font-semibold text-lg">{m.name}</h3>
//                         <p className="text-sm text-slate-400">{m.instrument}</p>
//                         {m.contact && (
//                             <p className="text-sm text-slate-400">📞 {m.contact}</p>
//                         )}
//                         <p className="text-sm text-slate-400">{m.songs}</p>
//                     </div>
//                 ))}
//             </div>


//         </div>
//     );
// };

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import apiClient from "../services/apiClient";
import { Musician } from "../types/musician";
import Header from "../components/Header";
import MusicianModal from "../modals/MusicianModal";
import { Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const MusiciansPage: React.FC = () => {
    const [musicians, setMusicians] = useState<Musician[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [editingMusician, setEditingMusician] = useState<Musician | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const location = useLocation();
    const { currentUser, isAdmin } = useAuth();

    useEffect(() => {
        if (location.state?.openModal) {
            setShowModal(true);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    useEffect(() => {
        const fetchMusicians = async () => {
            try {
                const res = await apiClient.get("/musicians");
                setMusicians(res.data);
            } catch (err) {
                console.error("Erro ao buscar músicos:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMusicians();
    }, []);

    const handleSaveMusician = async (musicianData: Musician) => {
        try {
            setSaving(true);
            if (editingMusician) {
                const res = await apiClient.put(`/musicians/${editingMusician.id}`, musicianData);
                setMusicians((prev) =>
                    prev.map((m) => (m.id === editingMusician.id ? res.data : m))
                );
            } else {
                const newMusician = {
                    ...musicianData,
                    userId: currentUser?.uid
                };
                const res = await apiClient.post("/musicians", newMusician);
                setMusicians((prev) => [...prev, res.data]);
            }
            setShowModal(false);
            setEditingMusician(null);
        } catch (err) {
            console.error("❌ Error saving musician:", err);
            alert("Falha ao salvar músico. Tente novamente.");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteMusician = async (id?: string) => {
        if (!id) return;
        if (!window.confirm("Tem certeza que deseja excluir este músico?")) return;

        try {
            await apiClient.delete(`/musicians/${id}`);
            setMusicians((prev) => prev.filter((m) => m.id !== id));
        } catch (err) {
            console.error("Erro ao excluir músico:", err);
            alert("Erro ao excluir músico.");
        }
    };

    const openModal = (musician?: Musician) => {
        setEditingMusician(musician || null);
        setShowModal(true);
    };

    return (
        <div className="p-4 md:p-8">
            <Header />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Integrantes</h2>
                {isAdmin && (
                    <button
                        onClick={() => openModal()}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow hover:opacity-90 transition-all"
                    >
                        + Novo Integrante
                    </button>
                )}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {musicians.length === 0 ? (
                    <p className="text-slate-400">Nenhum músico cadastrado ainda.</p>
                ) : (
                    musicians.map((m) => (
                        <div
                            key={m.id}
                            className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:bg-slate-700/60 transition relative"
                        >
                            <div className="absolute top-2 right-2 flex gap-2">
                                {(isAdmin || m.userId === currentUser?.uid) && (
                                    <>
                                        <button
                                            onClick={() => openModal(m)}
                                            className="text-blue-400 hover:text-blue-200"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteMusician(m.id)}
                                            className="text-red-400 hover:text-red-200"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </>
                                )}
                            </div>

                            <h3 className="font-semibold text-lg">{m.name}</h3>
                            <p className="text-sm text-slate-400">{m.instrument}</p>
                            {m.contact && (
                                <p className="text-sm text-slate-400">📞 {m.contact}</p>
                            )}
                            {m.email && <p className="text-sm text-slate-400">✉️ {m.email}</p>}
                            {m.birthDate && (
                                <p className="text-xs text-slate-500">
                                    🎂 {new Date(m.birthDate).toLocaleDateString("pt-BR")}
                                </p>
                            )}
                            {m.unavailableDates && m.unavailableDates.length > 0 && (
                                <div className="mt-2">
                                    <p className="text-xs text-slate-400">❌ Indisponível em:</p>
                                    <ul className="text-xs text-slate-500 list-disc list-inside">
                                        {m.unavailableDates.map((d, i) => (
                                            <li key={i}>{new Date(d).toLocaleDateString("pt-BR")}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* 🔹 Modal de músico (criar/editar) */}
            <MusicianModal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingMusician(null);
                }}
                onSubmit={handleSaveMusician}
                editingMusician={editingMusician}
            />

            {/* 🔹 Loader simples */}
            {loading && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center text-white z-50">
                    <div className="bg-slate-800/80 p-4 rounded-lg shadow-lg">
                        Salvando músico...
                    </div>
                </div>
            )}
        </div>
    );
};

export default MusiciansPage;


import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import apiClient from "../services/apiClient";
import MusicModal from "../modals/MusicModal";
import { Music } from "../types/music";
import Header from "../components/Header";
import { Pencil, Trash2 } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const RepertoirePage: React.FC = () => {
    const [repertoire, setRepertoire] = useState<Music[]>([]);
    const [showModal, setShowModal] = useState(false);
    const [editingMusic, setEditingMusic] = useState<Music | null>(null);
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

    // 🔹 Fetch data from backend (Firebase via API)
    useEffect(() => {
        const fetchRepertoire = async () => {
            try {
                const res = await apiClient.get("/repertoire");
                setRepertoire(res.data || []);
            } catch (err) {
                console.error("❌ Error fetching repertoire:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchRepertoire();
    }, []);

    // 🔹 Save new music to backend
    const handleSaveMusic = async (musicData: Music) => {
        try {
            setSaving(true);
            if (editingMusic) {
                // Edit
                const res = await apiClient.put(`/repertoire/${editingMusic.id}`, musicData);
                setRepertoire((prev) =>
                    prev.map((m) => (m.id === editingMusic.id ? res.data : m))
                );
            } else {
                // Create
                const newMusic = {
                    ...musicData,
                    createdBy: currentUser?.uid
                };
                const res = await apiClient.post("/repertoire", newMusic);
                setRepertoire((prev) => [...prev, res.data]);
            }
            setShowModal(false);
            setEditingMusic(null);
        } catch (err) {
            console.error("❌ Error saving music:", err);
            alert("Falha ao salvar música. Verifique os dados e tente novamente.");
        } finally {
            setSaving(false);
        }
    };

    // 🔹 Delete music from backend
    const handleDeleteMusic = async (id?: string) => {
        if (!id) return;
        if (!window.confirm("Tem certeza que deseja excluir esta música?")) return;

        try {
            await apiClient.delete(`/repertoire/${id}`);
            setRepertoire((prev) => prev.filter((m) => m.id !== id));
        } catch (err) {
            console.error("❌ Error deleting music:", err);
            alert("Erro ao excluir música.");
        }
    };

    const openModal = (music?: Music) => {
        setEditingMusic(music || null);
        setShowModal(true);
    };

    return (
        <div className="p-4 md:p-8">
            <Header />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Repertório</h2>
                <button
                    onClick={() => openModal()}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-teal-600 text-white rounded-lg shadow hover:opacity-90 transition-all"
                >
                    + Nova Música
                </button>
            </div>

            {loading ? (
                <p className="text-center text-slate-400">Carregando repertório...</p>
            ) : repertoire.length === 0 ? (
                <p className="text-center text-slate-400">Nenhuma música cadastrada ainda.</p>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {repertoire.map((m) => (
                        <div
                            key={m.id}
                            className="bg-slate-800/60 border border-slate-700 rounded-xl p-4 hover:bg-slate-700/60 transition relative"
                        >
                            <div className="absolute top-2 right-2 flex gap-2">
                                {(isAdmin || m.createdBy === currentUser?.uid) && (
                                    <>
                                        <button
                                            onClick={() => openModal(m)}
                                            className="text-cyan-400 hover:text-cyan-200"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteMusic(m.id)}
                                            className="text-red-400 hover:text-red-200"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </>
                                )}
                            </div>

                            <h3 className="font-semibold text-lg">{m.title}</h3>
                            <p className="text-sm text-slate-400 mb-1">{m.artist || "Artista desconhecido"}</p>
                            
                            <div className="flex gap-2 flex-wrap mt-3">
                                {m.key && (
                                    <span className="px-2 py-1 bg-slate-700/50 text-cyan-300 text-xs rounded-md border border-cyan-700/30">
                                        Tom: {m.key}
                                    </span>
                                )}
                                {m.bpm && (
                                    <span className="px-2 py-1 bg-slate-700/50 text-teal-300 text-xs rounded-md border border-teal-700/30">
                                        BPM: {m.bpm}
                                    </span>
                                )}
                            </div>

                            {m.url && (
                                <div className="mt-4">
                                    <a
                                        href={m.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs text-indigo-400 hover:text-indigo-300 inline-block underline"
                                    >
                                        Acessar Cifra / Link
                                    </a>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <MusicModal
                isOpen={showModal}
                onClose={() => {
                    setShowModal(false);
                    setEditingMusic(null);
                }}
                onSubmit={handleSaveMusic}
                editingMusic={editingMusic}
            />

            {saving && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center text-white z-50">
                    <div className="bg-slate-800/80 p-4 rounded-lg shadow-lg border border-slate-700">
                        Salvando música...
                    </div>
                </div>
            )}
        </div>
    );
};

export default RepertoirePage;

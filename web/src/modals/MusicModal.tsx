import React, { useState, useEffect } from "react";
import { Music } from "../types/music";

interface MusicModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (musicData: Music) => Promise<void>;
    editingMusic?: Music | null;
}

const MusicModal: React.FC<MusicModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    editingMusic,
}) => {
    const [formData, setFormData] = useState<Music>({
        title: "",
        artist: "",
        bpm: "",
        key: "",
        url: "",
    });

    useEffect(() => {
        if (editingMusic) {
            setFormData({
                id: editingMusic.id,
                title: editingMusic.title || "",
                artist: editingMusic.artist || "",
                bpm: editingMusic.bpm || "",
                key: editingMusic.key || "",
                url: editingMusic.url || "",
            });
        } else {
            setFormData({
                title: "",
                artist: "",
                bpm: "",
                key: "",
                url: "",
            });
        }
    }, [editingMusic]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="glass-effect rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">
                        {editingMusic ? "Editar Música" : "Nova Música"}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white text-2xl transition-colors"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Título
                        </label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Artista
                        </label>
                        <input
                            type="text"
                            name="artist"
                            value={formData.artist}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Tom
                        </label>
                        <input
                            type="text"
                            name="key"
                            value={formData.key}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            BPM
                        </label>
                        <input
                            type="text"
                            name="bpm"
                            value={formData.bpm}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            URL (Link do YouTube, Cifra, etc.)
                        </label>
                        <input
                            type="text"
                            name="url"
                            value={formData.url}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
                        />
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-slate-300 border border-slate-600 rounded-lg hover:bg-slate-700/50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-linear-to-r from-cyan-400 to-teal-600 text-white rounded-lg hover:from-cyan-500 hover:to-teal-700 transition-all shadow-lg"
                        >
                            {editingMusic ? "Salvar Alterações" : "Adicionar Música"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MusicModal;

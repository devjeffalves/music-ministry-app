// // src/modals/MusicianModal.tsx
// import React, { useState } from "react";
// import { Musician } from "../types/musician";

// interface Props {
//     isOpen: boolean;
//     onClose: () => void;
//     onSave: (newMusician: Musician) => void;
// }

// const MusicianModal: React.FC<Props> = ({ isOpen, onClose, onSave }) => {
//     const [musician, setMusician] = useState<Musician>({
//         name: "",
//         instrument: "",
//         contact: "",
//         email: "", // caso seu tipo exija
//     });

//     if (!isOpen) return null;

//     const handleSubmit = () => {
//         if (!musician.name || !musician.instrument || !musician.email) {
//             alert("Fill all required fields");
//             return;
//         }
//         onSave(musician);
//         onClose();
//         setMusician({ name: "", instrument: "", contact: "", email: "" });
//     };

//     return (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
//             <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md">
//                 <h2 className="text-xl font-semibold mb-4">Add Musician</h2>

//                 <input
//                     placeholder="Name"
//                     value={musician.name}
//                     onChange={(e) => setMusician({ ...musician, name: e.target.value })}
//                     className="w-full border rounded p-2 mb-2"
//                 />
//                 <input
//                     placeholder="Instrument"
//                     value={musician.instrument}
//                     onChange={(e) => setMusician({ ...musician, instrument: e.target.value })}
//                     className="w-full border rounded p-2 mb-2"
//                 />
//                 <input
//                     placeholder="Email"
//                     value={musician.email}
//                     onChange={(e) => setMusician({ ...musician, email: e.target.value })}
//                     className="w-full border rounded p-2 mb-2"
//                 />
//                 <input
//                     placeholder="Contact (optional)"
//                     value={musician.contact}
//                     onChange={(e) => setMusician({ ...musician, contact: e.target.value })}
//                     className="w-full border rounded p-2 mb-2"
//                 />

//                 <div className="flex justify-end gap-3 mt-4">
//                     <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
//                     <button onClick={handleSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default MusicianModal;
// src/components/MusicianModal.tsx
import React, { useState, useEffect } from "react";
import { Musician } from "../types/musician";
import CalendarSelector from "../components/CalendarSelector";

interface MusicianModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (musicianData: Musician) => Promise<void>;
    editingMusician?: Musician | null;
}

const MusicianModal: React.FC<MusicianModalProps> = ({
    isOpen,
    onClose,
    onSubmit,
    editingMusician,
}) => {
    const [formData, setFormData] = useState<Musician>({
        name: "",
        instrument: "",
        contact: "",
        email: "",
        birthDate: "",
        unavailableDates: [],
    });

    const handleToggleUnavailableDate = (date: string) => {
        setFormData((prev) => {
            const exists = prev.unavailableDates.includes(date);
            return {
                ...prev,
                unavailableDates: exists 
                    ? prev.unavailableDates.filter(d => d !== date)
                    : [...prev.unavailableDates, date]
            };
        });
    };

    useEffect(() => {
        if (editingMusician) {
            setFormData({
                id: editingMusician.id,
                name: editingMusician.name || "",
                instrument: editingMusician.instrument || "",
                contact: editingMusician.contact || "",
                email: editingMusician.email || "",
                birthDate: editingMusician.birthDate || "",
                unavailableDates: editingMusician.unavailableDates || [],
            });
        } else {
            setFormData({
                name: "",
                instrument: "",
                contact: "",
                email: "",
                birthDate: "",
                unavailableDates: [],
            });
        }
    }, [editingMusician]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await onSubmit(formData);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="glass-effect rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">
                        {editingMusician ? "Edit Musician" : "New Musician"}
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
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Main Instrument
                        </label>
                        <select
                            name="instrument"
                            required
                            value={formData.instrument}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                            <option value="">Select...</option>
                            {[
                                "Vocal",
                                "Guitar",
                                "Electric Guitar",
                                "Bass",
                                "Drums",
                                "Keyboard",
                                "Piano",
                                "Saxophone",
                                "Flute",
                                "Violin",
                                "Other",
                            ].map((instrument) => (
                                <option key={instrument} value={instrument}>
                                    {instrument}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Phone
                        </label>
                        <input
                            type="tel"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Birth Date
                        </label>
                        <input
                            type="date"
                            name="birthDate"
                            value={formData.birthDate}
                            onChange={handleChange}
                            className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Datas Indisponíveis (Clique no calendário para marcar)
                        </label>
                        <CalendarSelector 
                            selectedDates={formData.unavailableDates} 
                            onToggleDate={handleToggleUnavailableDate} 
                        />
                    </div>

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-slate-300 border border-slate-600 rounded-lg hover:bg-slate-700/50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
                        >
                            {editingMusician ? "Save Changes" : "Add Musician"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MusicianModal;

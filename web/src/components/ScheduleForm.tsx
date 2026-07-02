// import React, { useState } from "react";
// import { Schedule } from "../types/schedule";

// interface ScheduleFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSave: (schedule: Schedule) => Promise<void>;
// }

// const ScheduleForm: React.FC<ScheduleFormProps> = ({ isOpen, onClose, onSave }) => {
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [event, setType] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await onSave({
//       date, time, event,
//       id: "",
//       musicians: [],
//       repertoire: [],
//       notes: ""
//     });
//     setDate(""); setTime(""); setType("");
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-slate-900 rounded-xl p-6 w-full max-w-md shadow-2xl">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-xl font-bold text-white">Add Schedule</h3>
//           <button onClick={onClose} className="text-white text-2xl">&times;</button>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="date"
//             value={date}
//             onChange={(e) => setDate(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <input
//             type="time"
//             value={time}
//             onChange={(e) => setTime(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <select
//             value={event}
//             onChange={(e) => setType(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           >
//             <option value="">Select Type</option>
//             <option value="Morning Service">Morning Service</option>
//             <option value="Evening Service">Evening Service</option>
//             <option value="Special">Special</option>
//           </select>
//           <div className="flex justify-end space-x-2">
//             <button type="button" onClick={onClose} className="px-4 py-2 border rounded text-white hover:bg-slate-800">
//               Cancel
//             </button>
//             <button type="submit" className="px-4 py-2 bg-emerald-600 rounded text-white hover:bg-emerald-700">
//               Save
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ScheduleForm;

// import React, { useState } from "react";
// import { Schedule } from "../types/schedule";


// interface ScheduleFormProps {
//   onSave: (schedule: Schedule) => void;
//   onCancel: () => void;
// }

// const ScheduleForm: React.FC<ScheduleFormProps> = ({ onSave, onCancel }) => {
//   const [formData, setFormData] = useState<Schedule>({
//     date: "",
//     event: "",
//     title: "",
//     time: "",
//     location: "",
//     musicians: [],
//     repertoire: [],
//     notes: ""
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSave(formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="border-b-black text-black flex flex-col gap-3">
//       <input
//         type="date"
//         name="date"
//         className="border p-2 rounded"
//         value={formData.date}
//         onChange={handleChange}
//         required
//       />
//       <input
//         name="event"
//         placeholder="Event"
//         className="border p-2 rounded"
//         value={formData.event}
//         onChange={handleChange}
//         required
//       />
//       <input
//         name="location"
//         placeholder="Location"
//         className="border p-2 rounded"
//         value={formData.location}
//         onChange={handleChange}
//       />

//       <div className="flex justify-end gap-2 mt-2">
//         <button
//           type="button"
//           onClick={onCancel}
//           className="px-3 py-2 bg-gray-300 rounded hover:bg-gray-400"
//         >
//           Cancel
//         </button>
//         <button
//           type="submit"
//           className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
//         >
//           Save
//         </button>
//       </div>
//     </form>
//   );
// };

// export default ScheduleForm;

// import React, { useState, useEffect } from "react";
// import { Calendar, Music, User, Clock, MapPin, FileText } from "lucide-react";
// import Button from "../components/ui/Button";
// import { Schedule } from "../types/schedule";
// import { Musician } from "../types/musician";
// import { Repertoire } from "../types/repertoire";


// interface ScheduleFormProps {
//   onSubmit: (schedule: Schedule) => Promise<void> | void;
//   onDelete: (id: string) => Promise<void> | void;
//   editingSchedule?: Schedule | null;
//   onClose: () => void;
//   availableMusicians: Musician[];
//   availableRepertoire: Repertoire[];
// }

// const ScheduleForm: React.FC<ScheduleFormProps> = ({
//   onSubmit,
//   onDelete,
//   editingSchedule,
//   onClose,
//   availableMusicians,
//   availableRepertoire,
// }) => {
//   const [formData, setFormData] = useState<Schedule>({
//     id: "",
//     title: "",
//     date: "",
//     time: "",
//     event: "",
//     ministry: "",
//     location: "",
//     musicians: [],
//     repertoire: [],
//     song: [],
//     notes: "",
//   });

//   useEffect(() => {
//     if (editingSchedule) setFormData(editingSchedule);
//   }, [editingSchedule]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleMusicianSelect = (id: string) => {
//     setFormData((prev) => {
//       const exists = prev.musicians.some((m) => m.id === id);
//       const updated = exists
//         ? prev.musicians.filter((m) => m.id !== id)
//         : [...prev.musicians, availableMusicians.find((m) => m.id === id)!];
//       return { ...prev, musicians: updated };
//     });
//   };

//   const handleRepertoireSelect = (id: string) => {
//     setFormData((prev) => {
//       const exists = prev.repertoire.some((r) => r.id === id);
//       const updated = exists
//         ? prev.repertoire.filter((r) => r.id !== id)
//         : [...prev.repertoire, availableRepertoire.find((r) => r.id === id)!];
//       return { ...prev, repertoire: updated };
//     });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!formData.title || !formData.date || !formData.time || !formData.event) {
//       alert("Please fill in all required fields.");
//       return;
//     }

//     onSubmit(formData);
//     onClose();
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6 text-slate-100">
//       <div className="grid md:grid-cols-2 gap-5">
//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             Title
//           </label>
//           <input
//             name="title"
//             value={formData.title}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//             placeholder="Ex: Sunday Worship"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             Event
//           </label>
//           <input
//             name="event"
//             value={formData.event}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//             placeholder="Ex: Culto de Louvor"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             <Calendar className="inline w-4 h-4 mr-1" /> Date
//           </label>
//           <input
//             type="date"
//             name="date"
//             value={formData.date}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             <Clock className="inline w-4 h-4 mr-1" /> Time
//           </label>
//           <input
//             type="time"
//             name="time"
//             value={formData.time}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             <Music className="inline w-4 h-4 mr-1" /> Ministry
//           </label>
//           <input
//             name="ministry"
//             value={formData.ministry}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-slate-300">
//             <MapPin className="inline w-4 h-4 mr-1" /> Location
//           </label>
//           <input
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-semibold text-slate-300">
//           <User className="inline w-4 h-4 mr-1" /> Musicians
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {availableMusicians.map((musician) => (
//             <button
//               key={musician.id}
//               type="button"
//               onClick={() => handleMusicianSelect(musician.id)}
//               className={`px-3 py-1 rounded-lg border ${formData.musicians.some((m) => m.id === musician.id)
//                 ? "bg-blue-600 border-blue-500"
//                 : "bg-slate-800 border-slate-600"
//                 }`}
//             >
//               {musician.name}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-semibold text-slate-300">
//           Repertoire
//         </label>
//         <div className="flex flex-wrap gap-2">
//           {availableRepertoire.map((song) => {
//             // normaliza id para string vazia caso seja undefined (evita erros de tipagem)
//             const songId = song.id ?? "";

//             return (
//               <button
//                 key={songId || song.title} // fallback para title se não houver id
//                 type="button"
//                 onClick={() => {
//                   if (!songId) return; // não chama se não houver id
//                   handleRepertoireSelect(songId);
//                 }}
//                 className={`px-3 py-1 rounded-lg border ${formData.repertoire.some((r) => r.id === songId)
//                   ? "bg-green-600 border-green-500"
//                   : "bg-slate-800 border-slate-600"
//                   }`}
//               >
//                 {song.title}
//               </button>
//             );
//           })}
//         </div>

//       </div>

//       <div>
//         <label className="block text-sm font-semibold text-slate-300">
//           <FileText className="inline w-4 h-4 mr-1" /> Notes
//         </label>
//         <textarea
//           name="notes"
//           value={formData.notes}
//           onChange={handleChange}
//           className="w-full bg-slate-800/40 border border-slate-600 rounded-lg px-3 py-2"
//           rows={3}
//           placeholder="Additional notes or details..."
//         />
//       </div>

//       <div className="flex justify-between mt-6">
//         <div className="flex gap-3">
//           <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
//             {editingSchedule ? "Update" : "Save"}
//           </Button>

//           {editingSchedule && (
//             <Button
//               type="button"
//               className="bg-red-600 hover:bg-red-700"
//               onClick={() => {
//                 if (editingSchedule?.id) {
//                   onDelete(editingSchedule.id);
//                 }
//               }}

//             >
//               Delete
//             </Button>
//           )}
//         </div>

//         <Button type="button" className="bg-slate-700 hover:bg-slate-600" onClick={onClose}>
//           Cancel
//         </Button>
//       </div>
//     </form>
//   );
// };

// export default ScheduleForm;


import React from "react";
import { Schedule } from "../types/schedule";
import { Musician } from "../types/musician";
import { Repertoire } from "../types/repertoire";

interface ScheduleFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (schedule: Schedule) => Promise<void>;
  availableMusicians: Musician[];
  availableRepertoire: Repertoire[];
  editingSchedule?: Schedule | null;
}

export const ScheduleFormModal: React.FC<ScheduleFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  availableMusicians,
  availableRepertoire,
  editingSchedule,
}) => {
  const [formData, setFormData] = React.useState<Schedule>({
    id: "",
    date: "",
    time: "",
    title: "",
    location: "",
    ministry: "",
    musicians: [],
    repertoire: [],
    notes: "",
    song: "",
  });

  React.useEffect(() => {
    if (editingSchedule) {
      setFormData(editingSchedule);
    } else {
      setFormData({
        id: "",
        date: "",
        time: "",
        title: "",
        location: "",
        ministry: "",
        musicians: [],
        repertoire: [],
        notes: "",
        song: "",
      });
    }
  }, [editingSchedule, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMusicianSelect = (musician: Musician) => {
    setFormData((prev) => {
      const alreadySelected = prev.musicians.some((m) => m.id === musician.id);
      return {
        ...prev,
        musicians: alreadySelected
          ? prev.musicians.filter((m) => m.id !== musician.id)
          : [...prev.musicians, musician],
      };
    });
  };

  const handleRepertoireSelect = (song: Repertoire) => {
    setFormData((prev) => {
      const alreadySelected = prev.repertoire.some((s) => s.id === song.id);
      return {
        ...prev,
        repertoire: alreadySelected
          ? prev.repertoire.filter((s) => s.id !== song.id)
          : [...prev.repertoire, song],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="glass-effect rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto border border-slate-600/50 shadow-2xl bg-slate-900/80">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">Nova Escala</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white text-2xl transition-colors"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* DATA E HORÁRIO */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Data do Culto
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Horário
              </label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* EVENTO */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Tipo de Culto
            </label>
            <select
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            >
              <option value="">Selecione...</option>
              <option value="Culto Jovens">Culto de Jovens</option>
              <option value="Escola Ester">Escola de Ester</option>
              <option value="Culto Mulheres">Culto de Mulheres</option>
              <option value="Culto Homens">Culto de Homens</option>
              <option value="Domingo Manhã">Domingo Manhã</option>
              <option value="Domingo Noite">Domingo Noite</option>
              <option value="Quarta-feira">Quarta-feira</option>
              <option value="Especial">Culto Especial</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Ministério
            </label>
            <textarea
              name="ministry"
              value={formData.ministry}
              onChange={handleInputChange}
              rows={1}
              placeholder="Igreja"
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Endereço
            </label>
            <textarea
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              rows={1}
              placeholder="Endereço"
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
            />
          </div>

          {/* MÚSICOS */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Músicos Escalados
            </label>
            <div className="space-y-2 max-h-40 overflow-y-auto bg-slate-800/30 border border-slate-600 rounded-lg p-3">
              {availableMusicians.map((musician) => {
                const isUnavailable = formData.date && musician.unavailableDates?.includes(formData.date);
                
                return (
                  <button
                    type="button"
                    key={musician.id}
                    disabled={isUnavailable}
                    onClick={() => handleMusicianSelect(musician)}
                    className={`w-full text-left px-3 py-2 rounded-lg border transition-colors ${
                      isUnavailable 
                        ? "bg-red-900/50 border-red-800 text-red-300 cursor-not-allowed opacity-60" 
                        : formData.musicians.some((m) => m.id === musician.id)
                          ? "bg-emerald-600 border-emerald-500 text-white"
                          : "bg-slate-700/50 border-slate-600 text-slate-300 hover:bg-slate-700"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{musician.name}</span>
                      {isUnavailable && <span className="text-xs">Indisponível</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* REPERTÓRIO */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Repertório da Escala
            </label>
            <div className="bg-slate-800/30 border border-slate-600 rounded-lg p-3">
              <div className="flex flex-wrap gap-2">
                {availableRepertoire.map((song) => {
                  const songId = song.id ?? "";
                  return (
                    <button
                      key={songId || song.title}
                      type="button"
                      onClick={() => songId && handleRepertoireSelect(song)}
                      className={`px-3 py-1 rounded-lg border text-sm transition-colors ${formData.repertoire.some((r) => r.id === songId)
                        ? "bg-green-600 border-green-500 text-white"
                        : "bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
                        }`}
                    >
                      {song.title}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* NOTAS */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Informações Importantes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              rows={2}
              placeholder="Ex: Ensaio às 18h, levar cabo extra..."
              className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none"
            />
          </div>

          {/* BOTÕES */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-300 border border-slate-600 rounded-lg hover:bg-slate-700/50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-linear-to-r from-violet-600 to-purple-600 text-white rounded-lg hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg"
            >
              {editingSchedule ? "Atualizar Escala" : "Criar Escala"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


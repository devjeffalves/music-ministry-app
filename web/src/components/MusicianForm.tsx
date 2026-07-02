// import React, { useState } from "react";
// import { Musician } from "../types/musician";

// interface MusicianFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSave: (musician: Musician) => Promise<void>;
// }

// const MusicianForm: React.FC<MusicianFormProps> = ({ isOpen, onClose, onSave }) => {
//   const [name, setName] = useState("");
//   const [instrument, setInstrument] = useState("");
//   const [email, setEmail] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await onSave({
//       name, instrument, email,
//       birthDate: ""
//     });
//     setName(""); setInstrument(""); setEmail("");
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-slate-900 rounded-xl p-6 w-full max-w-md shadow-2xl">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-xl font-bold text-white">Add Musician</h3>
//           <button onClick={onClose} className="text-white text-2xl">&times;</button>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <input
//             type="text"
//             placeholder="Instrument"
//             value={instrument}
//             onChange={(e) => setInstrument(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <div className="flex justify-end space-x-2">
//             <button type="button" onClick={onClose} className="px-4 py-2 border rounded text-white hover:bg-slate-800">
//               Cancel
//             </button>
//             <button type="submit" className="px-4 py-2 bg-purple-600 rounded text-white hover:bg-purple-700">
//               Save
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default MusicianForm;
import React, { useState } from "react";

interface MusicianFormProps {
  onSubmit: (data: MusicianData) => void;
  onCancel: () => void;
}

export interface MusicianData {
  nome: string;
  instrumento: string;
  telefone?: string;
  email?: string;
  nascimento?: string;
  indisponibilidade?: string;
}

export const MusicianForm: React.FC<MusicianFormProps> = ({
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<MusicianData>({
    nome: "",
    instrumento: "",
    telefone: "",
    email: "",
    nascimento: "",
    indisponibilidade: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id.replace("musico-", "")]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Nome */}
      <div className="mb-4">
        <label
          htmlFor="musico-nome"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          Nome Completo
        </label>
        <input
          type="text"
          id="musico-nome"
          required
          value={formData.nome}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Instrumento */}
      <div className="mb-4">
        <label
          htmlFor="musico-instrumento"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          Instrumento Principal
        </label>
        <select
          id="musico-instrumento"
          required
          value={formData.instrumento}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="">Selecione...</option>
          {[
            "Vocal",
            "Violão",
            "Guitarra",
            "Baixo",
            "Bateria",
            "Teclado",
            "Piano",
            "Saxofone",
            "Flauta",
            "Violino",
            "Outro",
          ].map((instrumento) => (
            <option key={instrumento} value={instrumento}>
              {instrumento}
            </option>
          ))}
        </select>
      </div>

      {/* Telefone */}
      <div className="mb-4">
        <label
          htmlFor="musico-telefone"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          Telefone
        </label>
        <input
          type="tel"
          id="musico-telefone"
          value={formData.telefone}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Email */}
      <div className="mb-4">
        <label
          htmlFor="musico-email"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          E-mail
        </label>
        <input
          type="email"
          id="musico-email"
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Nascimento */}
      <div className="mb-4">
        <label
          htmlFor="musico-nascimento"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          Data de Nascimento
        </label>
        <input
          type="date"
          id="musico-nascimento"
          value={formData.nascimento}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {/* Indisponibilidade */}
      <div className="mb-4">
        <label
          htmlFor="musico-indisponibilidade"
          className="block text-sm font-medium text-slate-300 mb-2"
        >
          Data de Indisponibilidade (opcional)
        </label>
        <input
          type="date"
          id="musico-indisponibilidade"
          value={formData.indisponibilidade}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        <p className="text-xs text-slate-400 mt-1">
          Informe uma data em que não estará disponível para escalas
        </p>
      </div>

      {/* Botões */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-slate-300 border border-slate-600 rounded-lg hover:bg-slate-700/50 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-linear-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
        >
          Adicionar Músico
        </button>
      </div>
    </form>
  );
};

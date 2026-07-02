// import React, { useState } from "react";
// import { Music } from "../types/music";

// interface MusicFormProps {
//   isOpen: boolean;
//   onClose: () => void;
//   onSave: (music: Music) => Promise<void>;
// }

// const MusicForm: React.FC<MusicFormProps> = ({ isOpen, onClose, onSave }) => {
//   const [title, setTitle] = useState("");
//   const [artist, setArtist] = useState("");
//   const [bpm, setBpm] = useState("");

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     await onSave({
//       title, artist, bpm,
//       id: ""
//     });
//     setTitle(""); setArtist(""); setBpm("");
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
//       <div className="bg-slate-900 rounded-xl p-6 w-full max-w-md shadow-2xl">
//         <div className="flex justify-between items-center mb-4">
//           <h3 className="text-xl font-bold text-white">Add Music</h3>
//           <button onClick={onClose} className="text-white text-2xl">&times;</button>
//         </div>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <input
//             type="text"
//             placeholder="Artist"
//             value={artist}
//             onChange={(e) => setArtist(e.target.value)}
//             required
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <input
//             type="text"
//             placeholder="BPM"
//             value={bpm}
//             onChange={(e) => setBpm(e.target.value)}
//             className="w-full px-3 py-2 rounded bg-slate-700 text-white"
//           />
//           <div className="flex justify-end space-x-2">
//             <button type="button" onClick={onClose} className="px-4 py-2 border rounded text-white hover:bg-slate-800">
//               Cancel
//             </button>
//             <button type="submit" className="px-4 py-2 bg-indigo-600 rounded text-white hover:bg-indigo-700">
//               Save
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default MusicForm;

import React, { useState } from "react";
import { Music } from "../types/music";

interface MusicFormProps {
  onSave: (music: Music) => void;
  onCancel: () => void;
}

const MusicForm: React.FC<MusicFormProps> = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState<Music>({
    title: "",
    artist: "",
    bpm: "",
    key: "",
    url: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-black">
      <input
        name="title"
        placeholder="Title"
        className="border p-2 rounded"
        value={formData.title}
        onChange={handleChange}
        required
      />
      <input
        name="artist"
        placeholder="Artist"
        className="border p-2 rounded"
        value={formData.artist}
        onChange={handleChange}
      />
      <input
        name="bpm"
        placeholder="BPM"
        className="border p-2 rounded"
        value={formData.bpm}
        onChange={handleChange}
      />
      <input
        name="key"
        placeholder="Key"
        className="border p-2 rounded"
        value={formData.key}
        onChange={handleChange}
      />
      <input
        name="url"
        placeholder="url"
        className="border p-2 rounded"
        value={formData.url}
        onChange={handleChange}
      />


      <div className="flex justify-end gap-2 mt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-2 bg-gray-300 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Save
        </button>
      </div>
    </form>
  );
};

export default MusicForm;

// import { useEffect, useState } from "react";
// import axios from "axios";

// interface Devotional {
//     day: string;
//     title: string;
//     verse: string;
//     text: string;
//     reflection: string;
// }

// export default function DevotionalSection() {
//     const [devotional, setDevotional] = useState<Devotional | null>(null);

//     useEffect(() => {
//         const fetchDevotional = async () => {
//             try {
//                 const res = await axios.get("http://localhost:3000/api/devotional/today");
//                 setDevotional(res.data);
//             } catch (error) {
//                 console.error("Error loading devotional:", error);
//             }
//         };
//         fetchDevotional();
//     }, []);

//     if (!devotional) return <p className="text-white">Carregando devocional...</p>;

//     return (
//         <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5">
//             <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-xl font-bold text-amber-300">✨ {devotional.title}</h3>
//             </div>
//             <p className="text-amber-200 font-semibold">{devotional.verse}</p>
//             <p className="text-slate-300 mt-2">{devotional.text}</p>
//             <p className="text-amber-100 mt-4 italic">{devotional.reflection}</p>
//         </div>
//     );
// }
// // src/components/DevotionalSection.tsx
// import React, { useEffect, useState } from "react";
// import axios from "axios";

// interface Devotional {
//     day: string;
//     title: string;
//     verse: string;
//     text: string;
//     reflection: string;
// }

// export default function DevotionalSection() {
//     const [devotional, setDevotional] = useState<Devotional | null>(null);
//     const [loading, setLoading] = useState<boolean>(true);

//     const fetchDevotional = async () => {
//         try {
//             setLoading(true);
//             // Rota do backend
//             const response = await axios.get<Devotional[]>("http://localhost:3000/api/devotional/today");
//             const devotionals = response.data;
//             // Escolher devocional aleatório
//             const randomIndex = Math.floor(Math.random() * devotionals.length);
//             setDevotional(devotionals[randomIndex]);
//         } catch (error) {
//             console.error("Erro ao carregar devocional:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchDevotional();
//     }, []);

//     if (loading) {
//         return (
//             <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5 text-center">
//                 Carregando devocional...
//             </div>
//         );
//     }

//     if (!devotional) {
//         return (
//             <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5 text-center">
//                 Nenhum devocional encontrado.
//             </div>
//         );
//     }

//     return (
//         <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5 text-center">
//             <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-xl font-bold text-amber-300">✨ {devotional.title}</h3>
//                 <button
//                     onClick={fetchDevotional}
//                     className="text-amber-400 hover:text-amber-300 text-sm"
//                 >
//                     🔄 Nova Mensagem
//                 </button>
//             </div>
//             <p className="text-amber-100 font-semibold mb-2">{devotional.verse}</p>
//             <p className="text-white mb-4">{devotional.text}</p>
//             <p className="text-amber-200 italic">{devotional.reflection}</p>
//         </div>
//     );
// }


// import React, { useEffect, useState } from "react";
// import axios from "axios";

// interface Devotional {
//     day: string;
//     title: string;
//     verse: string;
//     text: string;
//     reflection: string;
// }

// const DevotionalSection: React.FC = () => {
//     const [devotional, setDevotional] = useState<Devotional | null>(null);
//     const [error, setError] = useState<string>("");

//     const fetchDevotional = async () => {
//         try {
//             const response = await axios.get<Devotional>(
//                 "http://localhost:3000/api/devotional/today"
//             );
//             setDevotional(response.data);
//             setError("");
//         } catch (err) {
//             console.error("Erro ao carregar devocional:", err);
//             setError("Não foi possível carregar o devocional de hoje.");
//         }
//     };

//     useEffect(() => {
//         fetchDevotional();
//     }, []);

//     return (
//         <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mt-6">
//             {/* Card de Mensagem Devocional */}
//             <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5 transition-all duration-300">
//                 <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-xl font-bold text-amber-300">
//                         ✨ Mensagem Devocional
//                     </h3>
//                     <button
//                         onClick={fetchDevotional}
//                         className="text-amber-400 hover:text-amber-300 text-sm transition"
//                     >
//                         🔄 Nova
//                     </button>
//                 </div>

//                 <div id="mensagem-devocional" className="space-y-4 text-center">
//                     {error && <p className="text-red-400">{error}</p>}

//                     {devotional ? (
//                         <>
//                             <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
//                                 <h4 className="text-lg font-semibold text-amber-200">
//                                     {devotional.title}
//                                 </h4>
//                                 <p className="text-slate-200 pt-2">{devotional.text}</p>

//                                 <p className="italic text-slate-400">{devotional.verse}</p>

//                                 <br></br>
//                                 <div className="border-t border-amber-500/20 pt-2">
//                                     <p className="text-amber-200 font-medium">
//                                         {devotional.reflection}
//                                     </p>
//                                 </div>
//                             </div>
//                         </>
//                     ) : (
//                         !error && <p className="text-slate-400">Carregando devocional...</p>
//                     )}
//                 </div>
//                 <div className="text-center mt-3">
//                     <div className="text-amber-200 text-ms">
//                         💝 Que Deus abençoe nosso ministério musical
//                     </div>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default DevotionalSection;


import React, { useEffect, useState } from "react";
import axios from "axios";



interface Devotional {
    day: string;
    title: string;
    verse: string;
    text: string;
    reflection: string;
}

const DevotionalSection: React.FC = () => {
    const [devotional, setDevotional] = useState<Devotional | null>(null);
    const [error, setError] = useState<string>("");

    const fetchDevotional = async (endpoint: string) => {
        try {
            const response = await axios.get<Devotional>(endpoint);
            setDevotional(response.data);
            setError("");
        } catch (err) {
            console.error("Erro ao carregar devocional:", err);
            setError("Não foi possível carregar o devocional.");
        }
    };

    // Carrega o devocional do dia ao iniciar
    useEffect(() => {
        fetchDevotional("http://localhost:3000/api/devotional/today");
    }, []);

    // Gera um novo devocional aleatório //Adicionar FUTURAMENTE botão COMPARTILHAR
    const handleNewDevotional = () => {
        fetchDevotional("http://localhost:3000/api/devotional/random");
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-1 mt-2">
            <div className="glass-effect rounded-xl shadow-2xl p-6 border border-amber-500/30 bg-linear-to-br from-amber-500/5 to-yellow-500/5 transition-all duration-300">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-amber-300">✨ Mensagem Devocional</h3>
                    <button
                        onClick={handleNewDevotional}
                        className="text-amber-400 hover:text-amber-300 text-sm transition"
                    >
                        🔄 Nova
                    </button>

                </div>

                <div id="mensagem-devocional" className="space-y-4 text-center">
                    {error && <p className="text-red-400">{error}</p>}

                    {devotional ? (
                        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
                            <h4 className="text-lg font-semibold text-amber-200">
                                {devotional.title}
                            </h4>
                            <p className="text-slate-200 pt-2">{devotional.text}</p>
                            <p className="italic text-slate-400 mt-2">{devotional.verse}</p>

                            <div className="border-t border-amber-500/20 mt-3 pt-2">
                                <p className="text-amber-200 font-medium">
                                    {devotional.reflection}
                                </p>
                            </div>
                        </div>
                    ) : (
                        !error && <p className="text-slate-400">Carregando devocional...</p>
                    )}
                </div>

                <div className="text-center mt-3">
                    <div className="text-amber-200 text-sm">
                        Deus abençoe nosso ministério!
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DevotionalSection;

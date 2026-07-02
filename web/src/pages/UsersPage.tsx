import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import apiClient from "../services/apiClient";
import { useAuth } from "../contexts/AuthContext";
import { ShieldCheck, User } from "lucide-react";

interface UserProfile {
    uid: string;
    email: string;
    role: "admin" | "member";
    createdAt: string;
}

const UsersPage: React.FC = () => {
    const [users, setUsers] = useState<UserProfile[]>([]);
    const [loading, setLoading] = useState(true);
    const { isAdmin, currentUser } = useAuth();

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await apiClient.get("/users");
                setUsers(res.data);
            } catch (error) {
                console.error("Erro ao buscar usuários:", error);
            } finally {
                setLoading(false);
            }
        };

        if (isAdmin) {
            fetchUsers();
        }
    }, [isAdmin]);

    const handleRoleChange = async (uid: string, newRole: "admin" | "member") => {
        if (!window.confirm(`Tem certeza que deseja promover/rebaixar este usuário para ${newRole}?`)) return;

        try {
            await apiClient.put(`/users/${uid}/role`, { role: newRole });
            setUsers(prev => prev.map(u => u.uid === uid ? { ...u, role: newRole } : u));
        } catch (error) {
            console.error("Erro ao atualizar cargo:", error);
            alert("Erro ao atualizar cargo do usuário.");
        }
    };

    if (!isAdmin) {
        return (
            <div className="p-4 md:p-8">
                <Header />
                <p className="text-red-400 text-center mt-10">Acesso negado. Apenas administradores podem ver esta página.</p>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8">
            <Header />

            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Gestão de Usuários</h2>
            </div>

            {loading ? (
                <p className="text-slate-400">Carregando usuários...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {users.map(u => (
                        <div key={u.uid} className="bg-slate-800/40 border border-slate-600 rounded-lg p-4 flex flex-col justify-between">
                            <div className="flex items-start gap-3 mb-4">
                                <div className={`p-2 rounded-lg ${u.role === "admin" ? "bg-purple-900/50 text-purple-400" : "bg-slate-700/50 text-slate-400"}`}>
                                    {u.role === "admin" ? <ShieldCheck size={24} /> : <User size={24} />}
                                </div>
                                <div>
                                    <h3 className="font-semibold">{u.email}</h3>
                                    <p className="text-xs text-slate-400">ID: {u.uid.slice(0, 8)}...</p>
                                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full mt-1 inline-block ${u.role === 'admin' ? 'bg-purple-500/20 text-purple-300' : 'bg-slate-600/50 text-slate-300'}`}>
                                        {u.role}
                                    </span>
                                </div>
                            </div>

                            <div className="border-t border-slate-700 pt-3 flex justify-between items-center mt-auto">
                                <span className="text-xs text-slate-500">
                                    Cadastrado em: {new Date(u.createdAt).toLocaleDateString("pt-BR")}
                                </span>
                                
                                {u.uid !== currentUser?.uid && (
                                    <button
                                        onClick={() => handleRoleChange(u.uid, u.role === "admin" ? "member" : "admin")}
                                        className={`px-3 py-1 text-xs font-semibold rounded transition-colors ${
                                            u.role === "admin" 
                                            ? "bg-slate-700 hover:bg-slate-600 text-slate-300" 
                                            : "bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 border border-purple-500/30"
                                        }`}
                                    >
                                        {u.role === "admin" ? "Remover Admin" : "Tornar Admin"}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UsersPage;

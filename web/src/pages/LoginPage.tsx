import React, { useState } from "react";
import { auth } from "../config/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, email, password);
            } else {
                await createUserWithEmailAndPassword(auth, email, password);
            }
        } catch (err: any) {
            setError(err.message || "Erro na autenticação.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0B0F19] via-[#1A1025] to-[#0B0F19]">
            <div className="glass-effect p-8 rounded-2xl w-full max-w-md shadow-2xl border border-slate-700/50">
                <h2 className="text-3xl font-bold text-center text-white mb-6">
                    {isLogin ? "Acesso ao Sistema" : "Criar Conta"}
                </h2>
                
                {error && (
                    <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-4 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-slate-300 text-sm font-medium mb-1">E-mail</label>
                        <input 
                            type="email" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-slate-300 text-sm font-medium mb-1">Senha</label>
                        <input 
                            type="password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 bg-slate-800/50 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="w-full py-3 mt-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                    >
                        {isLogin ? "Entrar" : "Cadastrar"}
                    </button>
                </form>

                <p className="text-center text-slate-400 mt-6 text-sm">
                    {isLogin ? "Ainda não tem conta?" : "Já possui conta?"}{" "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-purple-400 hover:text-purple-300 underline font-medium"
                    >
                        {isLogin ? "Cadastre-se" : "Faça Login"}
                    </button>
                </p>
            </div>
        </div>
    );
}

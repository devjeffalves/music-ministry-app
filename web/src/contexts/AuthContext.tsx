import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../config/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import apiClient from "../services/apiClient";

export interface UserProfile {
    uid: string;
    email: string;
    role: "admin" | "member";
    musicianId?: string; // If they are a member, they might be linked to a Musician document
}

interface AuthContextType {
    currentUser: FirebaseUser | null;
    userProfile: UserProfile | null;
    loading: boolean;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
    currentUser: null,
    userProfile: null,
    loading: true,
    isAdmin: false,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user);
            if (user) {
                try {
                    // Try to fetch profile from backend
                    const res = await apiClient.get(`/users/${user.uid}`);
                    setUserProfile(res.data);
                } catch (err: any) {
                    // If profile doesn't exist, we might need to create it (first login)
                    if (err.response?.status === 404) {
                        console.warn("Perfil não encontrado no backend. Cadastrando...");
                        try {
                            const res = await apiClient.post(`/users`, {
                                uid: user.uid,
                                email: user.email,
                            });
                            setUserProfile(res.data);
                        } catch (createErr) {
                            console.error("Erro ao criar perfil:", createErr);
                            setUserProfile(null);
                        }
                    } else {
                        console.error("Erro ao buscar perfil de usuário:", err);
                        setUserProfile(null);
                    }
                }
            } else {
                setUserProfile(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const isAdmin = userProfile?.role === "admin";

    return (
        <AuthContext.Provider value={{ currentUser, userProfile, loading, isAdmin }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

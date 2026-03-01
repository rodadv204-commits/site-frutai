import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { name: 'Rod', role: 'admin' | 'user' | 'collector' }

    const login = (role) => {
        // Papéis híbridos: se é coletor, também é usuário premium.
        if (role === 'admin') setUser({ name: 'Rod (Admin)', role: 'admin', isPremium: true });
        if (role === 'collector') setUser({ name: 'Rod (Coletor)', role: 'collector', isPremium: true });
        if (role === 'user') setUser({ name: 'Rod (Cliente)', role: 'user', isPremium: true });
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

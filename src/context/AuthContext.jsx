import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { name: 'Rod', role: 'admin' | 'user' | 'collector' }

    const login = (role) => {
        if (role === 'admin') setUser({ name: 'Admin Rod', role: 'admin' });
        if (role === 'collector') setUser({ name: 'Coletor Silva', role: 'collector' });
        if (role === 'user') setUser({ name: 'Cliente João', role: 'user' });
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

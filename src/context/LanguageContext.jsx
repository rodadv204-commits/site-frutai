import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    // Default to Portuguese since it is the protagonist language requested by the User
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('frutai_language') || 'pt';
    });

    useEffect(() => {
        localStorage.setItem('frutai_language', language);
    }, [language]);

    const changeLanguage = (lang) => {
        setLanguage(lang);
    };

    return (
        <LanguageContext.Provider value={{ language, changeLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);

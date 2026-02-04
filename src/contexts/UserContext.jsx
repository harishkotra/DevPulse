import React, { createContext, useContext, useEffect, useState } from 'react';
import { getUsername, getPreferences, savePreferences, regenerateUsername as regen } from '../lib/storage';

const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    const [username, setUsername] = useState(null);
    const [preferences, setPreferences] = useState({ tags: [], onboardingDone: false });
    const [savedArticles, setSavedArticles] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        const loadUser = async () => {
            const u = await getUsername();
            setUsername(u);

            const p = getPreferences();
            if (p) setPreferences(p);

            const saved = localStorage.getItem('devpulse_saved');
            if (saved) {
                try {
                    setSavedArticles(JSON.parse(saved));
                } catch (e) { console.error('Failed to load saved articles', e); }
            }
            setIsInitialized(true);
        };
        loadUser();
    }, []);

    const updatePreferences = (newPrefs) => {
        setPreferences(newPrefs);
        savePreferences(newPrefs);
    };

    const regenerateUsername = async () => {
        const u = await regen();
        setUsername(u);
    };

    const toggleBookmark = (article) => {
        let newSaved;
        if (savedArticles.find(a => a.id === article.id)) {
            newSaved = savedArticles.filter(a => a.id !== article.id);
        } else {
            newSaved = [article, ...savedArticles];
        }
        setSavedArticles(newSaved);
        localStorage.setItem('devpulse_saved', JSON.stringify(newSaved));
    };

    const isBookmarked = (articleId) => {
        return savedArticles.some(a => a.id === articleId);
    };

    return (
        <UserContext.Provider value={{
            username,
            preferences,
            updatePreferences,
            regenerateUsername,
            savedArticles,
            toggleBookmark,
            isBookmarked,
            isInitialized
        }}>
            {children}
        </UserContext.Provider>
    );
};

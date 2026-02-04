import { openDB } from 'idb';

const DB_NAME = 'devpulse-db';
const STORE_ARTICLES = 'articles';
const STORE_USER = 'user';

// Initialize IndexedDB
const dbPromise = openDB(DB_NAME, 1, {
    upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_ARTICLES)) {
            db.createObjectStore(STORE_ARTICLES, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(STORE_USER)) {
            db.createObjectStore(STORE_USER, { keyPath: 'key' });
        }
    },
});

// --- User Identity ---

export const getUsername = async () => {
    // Try LocalStorage first for speed
    let username = localStorage.getItem('devpulse_username');
    if (username) return username;

    // Generate new one
    username = generateRandomUsername();
    localStorage.setItem('devpulse_username', username);
    return username;
};

export const regenerateUsername = async () => {
    const username = generateRandomUsername();
    localStorage.setItem('devpulse_username', username);
    return username;
};

const ADJECTIVES = ['Quick', 'Lazy', 'Happy', 'Grumpy', 'Brave', 'Calm', 'Witty', 'Silent', 'Cosmic', 'Digital'];
const NOUNS = ['Fox', 'Badger', 'Coder', 'Pilot', 'Ninja', 'Wizard', 'Panda', 'Falcon', 'Pixel', 'Glitch'];

function generateRandomUsername() {
    const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    const num = Math.floor(Math.random() * 1000);
    return `${adj}${noun}_${num}`;
}

// --- Preferences ---

export const getPreferences = () => {
    const prefs = localStorage.getItem('devpulse_prefs');
    return prefs ? JSON.parse(prefs) : { tags: [], onboardingDone: false };
};

export const savePreferences = (prefs) => {
    localStorage.setItem('devpulse_prefs', JSON.stringify(prefs));
};

// --- Offline Feed Cache ---

export const cacheArticles = async (articles) => {
    const db = await dbPromise;
    const tx = db.transaction(STORE_ARTICLES, 'readwrite');
    // Bulk put
    await Promise.all([
        ...articles.map(article => tx.store.put(article)),
        tx.done
    ]);
};

export const getCachedArticles = async () => {
    const db = await dbPromise;
    return db.getAll(STORE_ARTICLES);
};

export const getCachedArticle = async (id) => {
    const db = await dbPromise;
    return db.get(STORE_ARTICLES, parseInt(id)); // ID might be string/number, ensure match
};

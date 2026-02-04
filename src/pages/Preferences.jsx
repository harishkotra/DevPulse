import React from 'react';
import { useUser } from '../contexts/UserContext';
import { TopicSelector } from '../components/TopicSelector';
import { User as UserIcon } from 'lucide-react';

const Preferences = () => {
    const { updatePreferences, regenerateUsername, username } = useUser();

    return (
        <div className="space-y-md" style={{ paddingBottom: '2rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '2rem 0 1rem' }}>Preferences</h1>

            {/* Identity Section */}
            <div className="card mb-6">
                <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>Your Identity</h2>
                <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-[var(--bg-input)] rounded-full flex items-center justify-center">
                        <UserIcon size={24} className="text-[var(--text-tertiary)]" />
                    </div>
                    <div>
                        <p className="font-bold text-lg">@{username}</p>
                        <p className="text-sm text-[var(--text-secondary)]">Anonymous Profile</p>
                    </div>
                </div>
                <button className="btn-ghost w-full border border-[var(--border-light)]" onClick={regenerateUsername}>
                    Regenerate Username
                </button>
            </div>

            {/* Topics Section */}
            <TopicSelector />
        </div>
    );
};

export default Preferences;

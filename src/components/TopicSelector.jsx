import React, { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const SUGGESTED_TAGS = [
    'javascript', 'react', 'webdev', 'beginners', 'python',
    'career', 'css', 'design', 'opensource', 'productivity',
    'aws', 'node', 'security', 'android', 'ios'
];

export const TopicSelector = ({ onContinue }) => {
    const { preferences, updatePreferences } = useUser();
    const [customTag, setCustomTag] = useState('');

    const toggleTag = (tag) => {
        const currentTags = preferences.tags || [];
        let newTags;
        if (currentTags.includes(tag)) {
            newTags = currentTags.filter(t => t !== tag);
        } else {
            newTags = [...currentTags, tag];
        }
        updatePreferences({ ...preferences, tags: newTags });
    };

    const addCustomTag = (e) => {
        e.preventDefault();
        if (customTag && !preferences.tags?.includes(customTag)) {
            updatePreferences({ ...preferences, tags: [...(preferences.tags || []), customTag] });
            setCustomTag('');
        }
    };

    return (
        <div className="card">
            <h2 className="text-xl font-bold mb-2">Select Topics</h2>
            <p className="text-secondary mb-4">
                Pick a few topics to start your personalized feed.
            </p>

            <div className="flex flex-wrap gap-2 mb-6 w-full">
                {SUGGESTED_TAGS.map(tag => (
                    <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`tag-chip ${preferences.tags?.includes(tag) ? 'active' : ''}`}
                        style={{ fontSize: '0.9rem', padding: '6px 12px', cursor: 'pointer' }}
                    >
                        #{tag}
                    </button>
                ))}
            </div>

            <form onSubmit={addCustomTag} className="flex gap-2 mb-4 w-full">
                <input
                    type="text"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    placeholder="Add custom tag..."
                    className="flex-1 p-2 rounded-md border border-[var(--border-light)] bg-[var(--bg-input)] text-[var(--text-primary)] min-w-0"
                />
                <button type="submit" className="btn" style={{ padding: '0 12px', flexShrink: 0 }}>
                    <Plus size={20} />
                </button>
            </form>

            {/* Selected Custom Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
                {(preferences.tags || [])
                    .filter(t => !SUGGESTED_TAGS.includes(t))
                    .map(tag => (
                        <button
                            key={tag}
                            onClick={() => toggleTag(tag)}
                            className="tag-chip active flex items-center gap-1"
                            style={{ cursor: 'pointer' }}
                        >
                            #{tag} <X size={14} />
                        </button>
                    ))}
            </div>

            {onContinue && (
                <button
                    className="btn w-full py-3 text-lg justify-center"
                    disabled={(!preferences.tags || preferences.tags.length === 0)}
                    onClick={onContinue}
                >
                    Start Reading
                </button>
            )}
        </div>
    );
};

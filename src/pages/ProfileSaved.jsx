import React, { useState } from 'react';
import { useUser } from '../contexts/UserContext';
import { ArticleCard } from '../components/ArticleCard';
import { User as UserIcon, Bookmark, Hash, Calendar } from 'lucide-react';

export const Profile = () => {
    const { username, preferences, savedArticles } = useUser();

    return (
        <div className="space-y-lg pb-20">
            {/* Header */}
            <div className="flex flex-col items-center py-10">
                <div className="w-28 h-28 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6 border-4 border-[var(--bg-card)] shadow-lg">
                    <UserIcon size={56} className="text-[var(--text-tertiary)]" />
                </div>
                <h1 className="text-3xl font-extrabold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)]">
                    @{username}
                </h1>
                <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-xs font-medium text-[var(--text-secondary)]">
                    DevPulse Reader
                </span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 px-2">
                <div className="card flex flex-col items-center justify-center p-6 transition-all hover:scale-[1.02]">
                    <div className="profile-stat-icon-wrapper stat-blue">
                        <Bookmark size={24} />
                    </div>
                    <div className="text-3xl font-black mb-1">{savedArticles.length}</div>
                    <div className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">Saved</div>
                </div>

                <div className="card flex flex-col items-center justify-center p-6 transition-all hover:scale-[1.02]">
                    <div className="profile-stat-icon-wrapper stat-purple">
                        <Hash size={24} />
                    </div>
                    <div className="text-3xl font-black mb-1">{preferences.tags?.length || 0}</div>
                    <div className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">Topics</div>
                </div>
            </div>

            {/* Account Info */}
            <div className="card mx-2">
                <div className="flex items-center gap-3 p-2">
                    <Calendar size={20} className="text-[var(--text-tertiary)]" />
                    <div className="flex-1">
                        <div className="text-sm font-medium">Joined</div>
                        <div className="text-xs text-[var(--text-secondary)]">February 2025</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Saved = () => {
    const { savedArticles } = useUser();

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">Saved Articles</h1>
            {savedArticles.length === 0 ? (
                <div className="text-center py-10 text-[var(--text-secondary)]">
                    No bookmarks yet.
                </div>
            ) : (
                <div className="space-y-md">
                    {savedArticles.map(a => (
                        <ArticleCard key={a.id} article={a} />
                    ))}
                </div>
            )}
        </div>
    );
};

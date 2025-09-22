import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { UserMenu } from './UserMenu';
import { AuthModal } from './AuthModal';

interface HeaderProps {
    title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
    const { isAuthenticated } = useAuth();
    const [isAuthModalOpen, setAuthModalOpen] = useState(false);

    return (
        <header className="bg-white shadow-md p-4 mb-8">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
                <nav>
                    {isAuthenticated ? (
                        <UserMenu />
                    ) : (
                        <button
                            onClick={() => setAuthModalOpen(true)}
                            className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            Login
                        </button>
                    )}
                </nav>
            </div>
            {isAuthModalOpen && <AuthModal onClose={() => setAuthModalOpen(false)} />}
        </header>
    );
};

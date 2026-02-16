import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';
import { UserRole } from '../types';
import { users as mockUsers } from '../mock/data';

interface AuthContextType {
    user: User | null;
    login: (email: string, role?: UserRole) => void;
    logout: () => void;
    isAuthenticated: boolean;
    switchRole: (role: UserRole) => void; // For demo purposes to quickly switch context
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('pom_user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (email: string, role?: UserRole) => {
        // Mock login logic
        const foundUser = mockUsers.find(u => u.email === email) ||
            mockUsers.find(u => u.role === role) ||
            mockUsers[0]; // Default fallback

        const userToSet = role ? { ...foundUser, role } : foundUser;

        setUser(userToSet);
        localStorage.setItem('pom_user', JSON.stringify(userToSet));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('pom_user');
    };

    const switchRole = (role: UserRole) => {
        // Find a user with that role or mock it
        const foundUser = mockUsers.find(u => u.role === role);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem('pom_user', JSON.stringify(foundUser));
        } else if (user) {
            const newUser = { ...user, role };
            setUser(newUser);
            localStorage.setItem('pom_user', JSON.stringify(newUser));
        }
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, switchRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

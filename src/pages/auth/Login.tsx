
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/base';
import { Input, Label, Select } from '../../components/ui/form-elements';

const Login: React.FC = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('requester@example.com');
    const [role, setRole] = useState<typeof UserRole[keyof typeof UserRole]>(UserRole.REQUESTER);
    const [password, setPassword] = useState('password');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, role);
        navigate('/');
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-gray-100">Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <Label htmlFor="role">Role (Mock)</Label>
                    <Select
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value as typeof UserRole[keyof typeof UserRole])}
                    >
                        {Object.values(UserRole).map((r) => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </Select>
                </div>
                <Button type="submit" className="w-full">
                    Login
                </Button>
            </form>
        </div>
    );
};

export default Login;

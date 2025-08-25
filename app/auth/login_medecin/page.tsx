'use client'

import { ChangeEvent, FormEvent, useState } from 'react';
import { Eye, EyeOff, Mail, Lock, Stethoscope } from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/header';
import { useRouter } from 'next/navigation';

const LoginMedecin = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

    const validateForm = () => {
        if (!formData.email || !formData.password) {
            setError('Veuillez remplir tous les champs');
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            setError('Veuillez entrer une adresse email valide');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:3001/auth/login-medecin', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Échec de la connexion');
            }

            localStorage.setItem('token', data.access_token);
            router.push('/medecins/dashboard');
        } catch (err: any) {
            setError(err.message || 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setIsLoading(false);
        }
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
            <Header />
            <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl w-full">
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden md:flex">
                        {/* Section gauche avec illustration/message */}
                        <div className="md:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 p-12 text-white flex flex-col justify-center">
                            <div className="text-center mb-8">
                                <Stethoscope className="h-16 w-16 mx-auto mb-4 text-blue-200" />
                                <h2 className="text-3xl font-bold mb-4">Espace Médecin</h2>
                                <p className="text-blue-100">
                                    Accédez à votre espace personnel pour gérer vos rendez-vous et suivre vos patients.
                                </p>
                            </div>
                        </div>

                        {/* Section droite avec formulaire */}
                        <div className="md:w-1/2 p-12">
                            <div className="max-w-md mx-auto">
                                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                                    Connexion
                                </h2>

                                {error && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                        <p className="text-sm text-red-600">{error}</p>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                            Email
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                placeholder="votre@email.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                disabled={isLoading}
                                                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg 
                                                         text-gray-900 placeholder-gray-400
                                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                         disabled:bg-gray-50 disabled:text-gray-500"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                            Mot de passe
                                        </label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                            <input
                                                type={showPassword ? "text" : "password"}
                                                id="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                disabled={isLoading}
                                                className="w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg 
                                                         text-gray-900 placeholder-gray-400
                                                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                         disabled:bg-gray-50 disabled:text-gray-500"
                                            />
                                            <button
                                                type="button"
                                                onClick={togglePasswordVisibility}
                                                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                                                disabled={isLoading}
                                            >
                                                {showPassword ? 
                                                    <EyeOff className="h-5 w-5" /> : 
                                                    <Eye className="h-5 w-5" />
                                                }
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full bg-blue-600 text-white py-3 rounded-lg
                                                 hover:bg-blue-700 transition-colors duration-200
                                                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                                                 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? 
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Connexion en cours...
                                            </span> : 
                                            'Se connecter'
                                        }
                                    </button>

                                    <div className="mt-6 flex items-center justify-between">
                                        <a href="/medecins" className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
                                            Créer un compte
                                        </a>
                                        <a href="/mot-de-passe-oublie" className="text-sm text-blue-600 hover:text-blue-800 hover:underline">
                                            Mot de passe oublié ?
                                        </a>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default LoginMedecin;
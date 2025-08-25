'use client'


import { ChangeEvent, FormEvent,useState  } from 'react';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/header';
import { useRouter } from 'next/navigation'; // Correct import for Next.js 13+

const LoginPatient = () => {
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
            const response = await fetch('http://localhost:3001/auth/login-patient', {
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
            router.push('/patients/dashboard');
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
        <div className="min-h-screen flex flex-col">
            <Header/>
            <div className="flex-1 flex items-center justify-center py-12">
                <div className="max-w-md w-full mx-auto bg-white shadow-md rounded-lg p-6">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Connexion Patient
                        </h2>
                    </div>
                    
                    {error && (
                        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label 
                                htmlFor="email" 
                                className="block text-sm font-medium text-gray-700"
                            >
                                Email
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-700" />
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="votre@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full text-gray-700 pl-10 pr-3 py-2 border border-gray-900 rounded-md 
                                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                             disabled:bg-gray-900 disabled:cursor-not-allowed"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label 
                                htmlFor="password" 
                                className="block text-sm font-medium text-gray-700"
                            >
                                Mot de passe
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-700" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full text-gray-700 pl-10 pr-10 py-2 border border-gray-700 rounded-md 
                                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                             disabled:bg-gray-100 disabled:cursor-not-allowed"
                                />
                                <button
                                    type="button"
                                    onClick={togglePasswordVisibility}
                                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-700"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-5 w-5" />
                                    ) : (
                                        <Eye className="h-5 w-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 
                                     text-white font-medium rounded-md
                                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                                     disabled:bg-blue-400 disabled:cursor-not-allowed
                                     transition-colors duration-200"
                        >
                            {isLoading ? 'Connexion...' : 'Se connecter'}
                        </button>
                    </form>

                    <div className="mt-4 flex items-center justify-between text-sm">
                        <a
                            href="/patients"
                            className="text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            S'inscrire
                        </a>
                        <a
                            href="/auth/forgot_password"
                            className="text-blue-600 hover:text-blue-700 transition-colors"
                        >
                            Mot de passe oublié
                        </a>
                    </div>
                </div>
            </div>
            <Footer/>
        </div>
    );
};

export default LoginPatient;
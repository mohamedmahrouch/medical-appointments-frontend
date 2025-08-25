
"use client"
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="bg-blue-600 text-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    {/* Logo/Home Link */}
                    <a 
                        href="/" 
                        className="text-xl font-bold hover:text-gray-200 transition duration-200"
                    >
                        Accueil
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="lg:hidden p-2 hover:bg-blue-700 rounded-md transition duration-200"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-4">
                        <a
                            href="/auth/login_patient"
                            className="px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                        >
                            Espace Patients
                        </a>
                        <a
                            href="/auth/login_medecin"
                            className="px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                        >
                            Espace Médecins
                        </a>
                        <a
                            href="/auth/login_infirmiere"
                            className="px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                        >
                            Espace Infirmières
                        </a>
                    </nav>
                </div>

                {/* Mobile Navigation */}
                <div 
                    className={`lg:hidden ${isMenuOpen ? 'block' : 'hidden'} py-4 space-y-2`}
                >
                    <a
                        href="/auth/login_patient"
                        className="block px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                    >
                        Espace Patients
                    </a>
                    <a
                        href="/auth/login_medecin"
                        className="block px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                    >
                        Espace Médecins
                    </a>
                    <a
                        href="/auth/login_infirmiere"
                        className="block px-4 py-2 rounded-md hover:bg-blue-700 transition duration-200 font-medium"
                    >
                        Espace Infirmières
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Header;
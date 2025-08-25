"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Footer from '@/components/Footer';
import AppointmentList from '@/components/AppointmentList';
import Header from '@/components/header';
import { jwtDecode } from 'jwt-decode';
import RendezVousForm from '@/components/RendezVousForm';
import ProfileUpdateForm from '@/components/ProfileUpdateForm';
import RendezVousUpdateForm from '@/components/RendezVousUpdateForm';
import { Calendar, Phone, Mail, User, Clock } from 'lucide-react';

interface PatientData {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    birthDate: string;
}

interface DashboardState {
    showRendezVousForm: boolean;
    showProfileUpdateForm: boolean;
    showRendezVousUpdateForm: boolean;
}

const PatientDashboard = () => {
    const [patientData, setPatientData] = useState<PatientData | null>(null);
    const [dashboardState, setDashboardState] = useState<DashboardState>({
        showRendezVousForm: false,
        showProfileUpdateForm: false,
        showRendezVousUpdateForm: false
    });
    const [selectedRendezVous, setSelectedRendezVous] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const toggleDashboardState = (key: keyof DashboardState) => {
        setDashboardState(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    useEffect(() => {
        const fetchPatientData = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                router.push('/auth/login_patient');
                return;
            }

            try {
                const decoded = jwtDecode(token);
                const patientId = decoded?.sub;

                if (!patientId) {
                    throw new Error('Token invalide : ID patient manquant');
                }

                const response = await fetch(`http://localhost:3001/patients/${patientId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Échec de la récupération des données patient');
                }

                const data = await response.json();
                setPatientData(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPatientData();
    }, [router]);

    const handleRendezVousUpdateClick = (rendezVous) => {
        setSelectedRendezVous(rendezVous);
        toggleDashboardState('showRendezVousUpdateForm');
    };

    const InfoCard = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
        <div className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm">
            <Icon className="w-5 h-5 text-indigo-500" />
            <div>
                <p className="text-sm text-gray-500">{label}</p>
                <p className="font-medium text-gray-900">{value}</p>
            </div>
        </div>
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-pulse space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-4 bg-gray-200 rounded w-36"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center text-red-500">
                    <p className="text-xl font-semibold">Une erreur est survenue</p>
                    <p className="mt-2">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />

            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* En-tête du tableau de bord */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Bonjour, {patientData?.firstName} 👋
                                </h1>
                                <p className="text-gray-500 mt-1">
                                    Bienvenue sur votre tableau de bord
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* Informations personnelles */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Informations personnelles
                                </h2>
                                <button 
                                    onClick={() => toggleDashboardState('showProfileUpdateForm')}
                                    className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                                >
                                    Modifier
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-4">
                                <InfoCard 
                                    icon={User}
                                    label="Nom complet"
                                    value={`${patientData?.firstName} ${patientData?.lastName}`}
                                />
                                <InfoCard 
                                    icon={Mail}
                                    label="Email"
                                    value={patientData?.email || ''}
                                />
                                <InfoCard 
                                    icon={Phone}
                                    label="Téléphone"
                                    value={patientData?.phone || ''}
                                />
                                <InfoCard 
                                    icon={Calendar}
                                    label="Date de naissance"
                                    value={patientData?.birthDate || ''}
                                />
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-lg p-6">
                            <h2 className="text font-semibold text-gray-900 mb-6">
                                Prochains rendez-vous                                 <button 
                                onClick={() => toggleDashboardState('showRendezVousForm')}
                                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors duration-200"
                            >
                                Nouveau rendez-vous
                            </button>
                            </h2>
                            
                            {dashboardState.showRendezVousForm && (
                                <RendezVousForm 
                                    patientId={patientData?.id}
                                    onClose={() => toggleDashboardState('showRendezVousForm')}
                                />
                            )}
                        </div>
                    </div>

                    {/* Liste des rendez-vous */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">
                            Historique des rendez-vous
                        </h2>
                        <AppointmentList 
                            patientId={patientData?.id} 
                            onEditRendezVous={handleRendezVousUpdateClick}
                        />
                    </div>
                </div>
            </main>

            <Footer />

            {/* Modals */}
            {dashboardState.showProfileUpdateForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <ProfileUpdateForm 
                            patientData={patientData} 
                            onClose={() => toggleDashboardState('showProfileUpdateForm')}
                        />
                    </div>
                </div>
            )}

            {dashboardState.showRendezVousUpdateForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <RendezVousUpdateForm 
                            rendezVousData={selectedRendezVous} 
                            onClose={() => toggleDashboardState('showRendezVousUpdateForm')}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PatientDashboard;
"use client"

import { useEffect, useState } from 'react';
import Footer from '@/components/Footer';
import Header from '@/components/header';
import { AppointmentType } from '@/types';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import { Calendar } from "lucide-react";

const MedecinDashboard = () => {
    const [appointments, setAppointments] = useState<AppointmentType[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fonction pour grouper les rendez-vous par jour
    const groupAppointmentsByDay = (appointments: AppointmentType[]) => {
        return appointments.reduce((groups, appointment) => {
            const date = appointment.date;
            if (!groups[date]) {
                groups[date] = [];
            }
            groups[date].push(appointment);
            return groups;
        }, {} as Record<string, AppointmentType[]>);
    };

    useEffect(() => {
        const fetchAppointments = async () => {
            const token = localStorage.getItem('token');

            if (!token) {
                window.location.href = '/auth/login_medecin';
                return;
            }

            try {
                const decoded = jwtDecode(token);
                const medecinId = decoded?.sub;

                if (!medecinId) {
                    throw new Error('Token invalide : ID médecin manquant');
                }

                const response = await axios.get(`http://localhost:3001/rendez-vous/medecin/${medecinId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.status === 200) {
                    setAppointments(response.data);
                } else {
                    throw new Error('Erreur lors de la récupération des rendez-vous');
                }
            } catch (err) {
                setError(err.message || 'Une erreur est survenue');
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen">
                <div className="m-auto">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen">
                <Header />
                <div className="container mx-auto px-4 py-8">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                        {error}
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const groupedAppointments = groupAppointmentsByDay(appointments);
    const sortedDates = Object.keys(groupedAppointments).sort();

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
                    <Calendar className="h-8 w-8 text-blue-500" />
                </div>

                {appointments.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md">
                        <div className="flex items-center justify-center h-32">
                            <p className="text-gray-500">Aucun rendez-vous programmé</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sortedDates.map((date) => (
                            <div key={date} className="bg-white rounded-lg shadow-md overflow-hidden">
                                <div className="bg-blue-500 px-4 py-2">
                                    <h2 className="text-white font-semibold">{date}</h2>
                                </div>
                                <div className="p-4">
                                    {groupedAppointments[date]
                                        .sort((a, b) => a.heure.localeCompare(b.heure))
                                        .map((appointment) => (
                                            <div key={appointment.id} 
                                                className="py-4 border-b border-gray-200 last:border-b-0">
                                                <div className="flex justify-between items-center">
                                                    <span className="font-medium text-blue-600">
                                                        {appointment.heure}
                                                    </span>
                                                    <span className={`px-2 py-1 rounded-full text-xs ${
                                                        appointment.statut === 'confirmé' 
                                                            ? 'bg-green-100 text-green-800'
                                                            : 'bg-yellow-100 text-yellow-800'
                                                    }`}>
                                                        {appointment.statut}
                                                    </span>
                                                </div>
                                                <div className="mt-2 space-y-1">
                                                    <p className="font-medium">
                                                        {appointment.patient.firstName} {appointment.patient.lastName}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {appointment.patient.email}
                                                    </p>
                                                    <p className="text-sm text-gray-500">
                                                        {appointment.patient.phone}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default MedecinDashboard;
'use client';

import { useEffect, useState } from 'react';
import { Calendar, Check, X, Edit, Trash, Plus, User, Phone, Mail, MapPin } from 'lucide-react';
import axios from 'axios';
import Header from '@/components/header';
import Footer from '@/components/Footer';
import { AppointmentType } from '@/types';

const InfirmiereDashboard = () => {
  const [appointments, setAppointments] = useState<AppointmentType[]>([]);
  const [patientsData, setPatientsData] = useState<Record<string, any>>({});
  const [medecins, setMedecins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentType | null>(null);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);
  const [newAppointment, setNewAppointment] = useState({
    date: '',
    heure: '',
    patientId: '',
    medecinId: '',
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/auth/login_infirmiere';
      return;
    }
    fetchAppointments(token);
    fetchMedecins();
  }, []);

  const fetchAppointments = async (token: string) => {
    try {
      const response = await axios.get('http://localhost:3001/rendez-vous', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        setAppointments(response.data);
        await Promise.all(
          response.data.map(async (appointment: any) => {
            const patientResponse = await axios.get(
              `http://localhost:3001/patients/${appointment.patient.id}`,
              {
                headers: { Authorization: `Bearer ${token}` },
              }
            );
            setPatientsData(prev => ({
              ...prev,
              [appointment.patientId]: patientResponse.data
            }));
          })
        );
      }
    } catch (err: any) {
      setError(err.message || 'Erreur de chargement des rendez-vous');
    } finally {
      setLoading(false);
    }
  };

  const fetchMedecins = async () => {
    try {
      const response = await axios.get('http://localhost:3001/medecin');
      setMedecins(response.data);
    } catch (err: any) {
      console.error(err);
      setError('Erreur lors de la récupération des médecins');
    }
  };

  const handleAction = async (action: 'update' | 'delete' | 'cancel', id: number, status?: string) => {
    const token = localStorage.getItem('token');
    try {
      if (action === 'update' || action === 'cancel') {
        const newStatus = action === 'cancel' ? 'annulé' : status;
        await axios.put(
          `http://localhost:3001/rendez-vous/${id}`,
          { statut: newStatus },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setAppointments((prev) =>
          prev.map((apt) => (apt.id === id ? { ...apt, statut: newStatus } : apt))
        );
      } else {
        await axios.delete(`http://localhost:3001/rendez-vous/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments((prev) => prev.filter((apt) => apt.id !== id));
      }
    } catch (err: any) {
      setError(err.message || `Erreur lors de l'action ${action}`);
    }
  };

  const handleNewAppointmentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewAppointment((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewAppointmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await axios.post(
        'http://localhost:3001/rendez-vous',
        {
          date: newAppointment.date,
          heure: newAppointment.heure,
          statut: 'en attente',
          patient: { id: newAppointment.patientId },
          medecin: { id: newAppointment.medecinId },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.status === 201) {
        setAppointments((prev) => [...prev, response.data]);
        setNewAppointment({ date: '', heure: '', patientId: '', medecinId: '' });
        setShowForm(false);
      }
    } catch (err: any) {
      setError(err.message || 'Erreur lors de la création du rendez-vous');
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'confirmé':
        return 'bg-green-100 text-green-800';
      case 'annulé':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const PatientDetails = ({ patient }: { patient: any }) => {
    if (!patient) return null;
    
    return (
      <div className="bg-gray-50 p-4 rounded-lg mt-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-2 text-gray-500" />
            <div>
              <p className="text-sm-black font-medium">{patient.firstName} {patient.lastName}</p>
              <p className="text-xs text-black-500">Né(e) le {new Date(patient.birthDate).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-gray-500" />
            <div>
              <p className="text-sm-black">{patient.phone}</p>
              <p className="text-xs text-gray-500">Contact principal</p>
            </div>
          </div>
          <div className="flex items-center">
            <Mail className="h-4 w-4 mr-2 text-gray-500" />
            <div>
              <p className="text-sm-black">{patient.email}</p>
              <p className="text-xs text-gray-500">Email</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord Infirmière</h1>
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white-black px-4 py-2 rounded-lg flex items-center"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus className="mr-2 h-4 w-4" /> Nouveau Rendez-vous
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleNewAppointmentSubmit} className="mb-8">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm-black font-medium text-gray-700">Date</label>
                <input
                  type="date"
                  name="date"
                  value={newAppointment.date}
                  onChange={handleNewAppointmentChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm-black font-medium text-gray-700">Heure</label>
                <input
                  type="time"
                  name="heure"
                  value={newAppointment.heure}
                  onChange={handleNewAppointmentChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                /> 
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Patient ID</label>
                <input
                  type="text"
                  name="patientId"
                  value={newAppointment.patientId}
                  onChange={handleNewAppointmentChange}
                  className="mt-1 block w-full text-black border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-sm-black font-medium text-gray-700">Médecin</label>
                <select
                  name="medecinId"
                  value={newAppointment.medecinId}
                  onChange={handleNewAppointmentChange}
                  className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Sélectionner un médecin</option>
                  {medecins.map((medecin) => (
                    <option key={medecin.id} value={medecin.id}>
                      Dr. {medecin.firstName} {medecin.lastName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <button
                  type="submit"
                  className="inline-flex justify-center py-2 px-4 text-black border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Ajouter Rendez-vous
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Patient</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Heure</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Médecin</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-black">Statut</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-black">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((appointment) => (
                <>
                  <tr key={appointment.id} className="hover:bg-gray-50">
                    <td 
                      className="px-6 py-4 text-sm-black font-medium text-blue-600 cursor-pointer"
                      onClick={() => setExpandedPatient(expandedPatient === appointment.patientId ? null : appointment.patientId)}
                    >
                      {patientsData[appointment.patientId]?.firstName} {patientsData[appointment.patientId]?.lastName}
                    </td>
                    <td className="px-6 py-4 text-sm text-black">
                      {new Date(appointment.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-black">
                      {appointment.heure}
                    </td>
                    <td className="px-6 py-4 text-sm text-black">
                      Dr. {appointment.medecin?.firstName} {appointment.medecin?.lastName}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusStyle(appointment.statut)}`}>
                        {appointment.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-sm space-x-2">
                      {appointment.statut === 'en attente' && (
                        <>
                          <button
                            onClick={() => handleAction('update', appointment.id, 'confirmé')}
                            className="text-green-600 hover:text-green-900"
                            title="Confirmer"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleAction('cancel', appointment.id)}
                            className="text-red-600 hover:text-red-900"
                            title="Annuler"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => setSelectedAppointment(appointment)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Modifier"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleAction('delete', appointment.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Supprimer"
                      >
                        
                       <Trash className="h-4 w-4" />
                     </button>
                   </td>
                 </tr>
                 {expandedPatient === appointment.patientId && (
                   <tr>
                     <td colSpan={6} className="px-6 py-4 text-black">
                       <PatientDetails patient={patientsData[appointment.patientId]} />
                     </td>
                   </tr>
                 )}
               </>
             ))}
           </tbody>
         </table>
       </div>
     </main>

     <Footer />
   </div>
 );
};

export default InfirmiereDashboard;
import { useState, useEffect } from 'react';
import { Clock, Calendar, Mail, User, ArrowUp, ArrowDown } from 'lucide-react';
import RendezVousUpdateForm from './RendezVousUpdateForm';

interface Patient {
  firstName: string;
  lastName: string;
  email: string;
}

interface Medecin {
  firstName: string;
  lastName: string;
  email: string;
}

interface Appointment {
  id: string;
  date: string;
  heure: string;
  statut: string;
  patient: Patient;
  medecin: Medecin;
}

interface AppointmentListProps {
  patientId: string;
}

interface AppointmentCardProps {
  appointment: Appointment;
  onEdit: (appointment: Appointment) => void;
  onDelete: (appointmentId: string) => void;
}

type SortOrder = 'asc' | 'desc';

const sortAppointments = (appointments: Appointment[], order: SortOrder = 'asc'): Appointment[] => {
  return appointments.sort((a, b) => {
    const dateA = new Date(`${a.date} ${a.heure}`);
    const dateB = new Date(`${b.date} ${b.heure}`);
    return order === 'asc' 
      ? dateA.getTime() - dateB.getTime()
      : dateB.getTime() - dateA.getTime();
  });
};

const AppointmentCard: React.FC<AppointmentCardProps> = ({ 
  appointment, 
  onEdit, 
  onDelete 
}) => (
  <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border border-gray-200">
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          {/* Date et Heure */}
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar className="w-4 h-4" />
            <span className="font-medium">{appointment.date}</span>
            <Clock className="w-4 h-4 ml-2" />
            <span>{appointment.heure}</span>
            <span className="ml-2 px-2 py-1 rounded bg-gray-100">{appointment.statut}</span>
          </div>

          {/* Patient Info */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-blue-500" />
              <span className="font-medium">
                {appointment.patient.firstName} {appointment.patient.lastName}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Mail className="w-4 h-4" />
              <span>{appointment.patient.email}</span>
            </div>
          </div>

          {/* Médecin Info */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-green-500" />
              <span className="font-medium">
                Dr. {appointment.medecin.firstName} {appointment.medecin.lastName}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-gray-500">
              <Mail className="w-4 h-4" />
              <span>{appointment.medecin.email}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
            onClick={() => onEdit(appointment)}
          >
            Modifier
          </button>
          <button
            onClick={() => {
              if (window.confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) {
                onDelete(appointment.id);
              }
            }}
            className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            Supprimer
          </button>
        </div>
      </div>
    </div>
  </div>
);

const AppointmentList: React.FC<AppointmentListProps> = ({ patientId }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  const fetchAppointments = async () => {
    try {
      const response = await fetch(`http://localhost:3001/rendez-vous/patient/${patientId}`);
      const data = await response.json();
      const appointmentsData = Array.isArray(data) ? data : [data];
      setAppointments(sortAppointments(appointmentsData, sortOrder));
      setError(null);
    } catch (err) {
      setError('Une erreur est survenue lors du chargement des rendez-vous');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [patientId, sortOrder]);

  const handleDelete = async (appointmentId: string) => {
    try {
      await fetch(`http://localhost:3001/rendez-vous/${appointmentId}`, {
        method: 'DELETE'
      });
      setAppointments(prev => sortAppointments(
        prev.filter(appointment => appointment.id !== appointmentId),
        sortOrder
      ));
    } catch (err) {
      console.error('Erreur lors de la suppression:', err);
      setError('Erreur lors de la suppression du rendez-vous');
    }
  };

  const handleUpdateSuccess = (updatedAppointment: Appointment) => {
    setAppointments(prev => 
      sortAppointments(
        prev.map(appointment => 
          appointment.id === updatedAppointment.id ? updatedAppointment : appointment
        ),
        sortOrder
      )
    );
    setEditingAppointment(null);
  };

  const formatDateHeure = (date: string, heure: string): Date => {
    return new Date(`${date} ${heure}`);
  };

  const isPastAppointment = (date: string, heure: string): boolean => {
    const appointmentDate = formatDateHeure(date, heure);
    const now = new Date();
    return appointmentDate < now;
  };

  if (loading) return <div className="text-center p-4">Chargement...</div>;
  if (error) return <div className="text-red-500 p-4">{error}</div>;
  if (!appointments.length) return <div className="text-gray-500 p-4">Aucun rendez-vous trouvé</div>;

  const futureAppointments = appointments.filter(
    app => !isPastAppointment(app.date, app.heure)
  );
  const pastAppointments = appointments.filter(
    app => isPastAppointment(app.date, app.heure)
  );

  return (
    <div className="space-y-6">
{/* Boutons de tri */}
<div className="flex justify-end space-x-2">
  <button
    onClick={() => setSortOrder('asc')}
    className={`px-4 py-2 rounded-full border-2 transition-all duration-200 ${
      sortOrder === 'asc' 
        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md' 
        : 'border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
    }`}
  >
    <div className="flex items-center space-x-2">
      <ArrowUp className={`w-4 h-4 ${
        sortOrder === 'asc' ? 'text-indigo-500' : 'text-gray-400'
      }`} />
      <span>Plus récent</span>
    </div>
  </button>
  <button
    onClick={() => setSortOrder('desc')}
    className={`px-4 py-2 rounded-full border-2 transition-all duration-200 ${
      sortOrder === 'desc' 
        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-md' 
        : 'border-gray-300 hover:border-indigo-300 hover:bg-indigo-50'
    }`}
  >
    <div className="flex items-center space-x-2">
      <ArrowDown className={`w-4 h-4 ${
        sortOrder === 'desc' ? 'text-indigo-500' : 'text-gray-400'
      }`} />
      <span>Plus ancien</span>
    </div>
  </button>
</div>

      {/* Formulaire de modification */}
      {editingAppointment && (
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Modifier le rendez-vous</h2>
          <RendezVousUpdateForm 
   
            rendezVousData={editingAppointment}
            //onSuccess={handleUpdateSuccess}
          />
        </div>
      )}

      {/* Rendez-vous à venir */}
      {futureAppointments.length > 0 && (
        <div className="mt-8 text-black">
          <h2 className="text-xl-black font-semibold mb-4">Rendez-vous à venir</h2>
          <div className="space-y-4">
            {futureAppointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onEdit={setEditingAppointment}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}

      {/* Rendez-vous passés */}
      {pastAppointments.length > 0 && (
        <div className="mt-8 text-black">
          <h2 className="text-xl font-semibold mb-4">Rendez-vous passés</h2>
          <div className="space-y-4 opacity-75">
            {pastAppointments.map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                onEdit={setEditingAppointment}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentList;
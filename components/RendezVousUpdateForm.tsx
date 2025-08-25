import { useState, useEffect } from 'react';
import axios from 'axios';

const RendezVousUpdateForm = ({ rendezVousData }) => {
  const [date, setDate] = useState(rendezVousData.date || '');
  const [heure, setHeure] = useState(rendezVousData.heure || '');
  const [statut, setStatut] = useState(rendezVousData.statut || '');
  const [medecinId, setMedecinId] = useState(rendezVousData.medecin?.id || '');
  const [medecins, setMedecins] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMedecins = async () => {
      try {
        const response = await axios.get('http://localhost:3001/medecin');
        setMedecins(response.data);
      } catch (err) {
        console.error('Erreur lors de la récupération des médecins', err);
        setError('Impossible de récupérer la liste des médecins. Veuillez réessayer plus tard.');
      }
    };

    fetchMedecins();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedRendezVousData = {
      date,
      heure,
      statut,
      patient: { id: rendezVousData.patient.id },
      medecin: { id: medecinId },
    };

    try {
      await axios.put(`http://localhost:3001/rendez-vous/${rendezVousData.id}`, updatedRendezVousData);
      setSuccessMessage('Rendez-vous mis à jour avec succès');
      setError(null);
   
    } catch (err) {
      console.error('Erreur lors de la mise à jour du rendez-vous', err);
      setError('Impossible de mettre à jour le rendez-vous. Veuillez réessayer.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        type="time"
        value={heure}
        onChange={(e) => setHeure(e.target.value)}
        className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <select
        value={medecinId}
        onChange={(e) => setMedecinId(e.target.value)}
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
      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Mettre à jour le Rendez-vous
      </button>
      {successMessage && <p className="text-green-500 mt-4">{successMessage}</p>}
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </form>
  );
};

export default RendezVousUpdateForm;
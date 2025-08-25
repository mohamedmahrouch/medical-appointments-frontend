import { useState, useEffect } from 'react';
import axios from 'axios';

const RendezVousForm = ({ patientId }) => {
    const [date, setDate] = useState('');
    const [heure, setHeure] = useState(''); // Changed from time to heure
    const [statut, setStatut] = useState('en attente');
    const [medecinId, setMedecinId] = useState('');
    const [medecins, setMedecins] = useState([]);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        const fetchMedecins = async () => {
            try {
                const response = await axios.get('http://localhost:3001/medecin');
                setMedecins(response.data);
            } catch (err:any) {
                console.error(err);
                setError('Erreur lors de la récupération des médecins');
            }
        };

        fetchMedecins();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const rendezVousData = { 
            date, 
            heure, 
            statut, 
            patient: { id: patientId }, 
            medecin: { id: medecinId } 
        };
        console.log(rendezVousData);
        try {
            await axios.post('http://localhost:3001/rendez-vous', rendezVousData);
            setSuccessMessage('Rendez-vous ajouté avec succès !');
            setDate('');
            setHeure(''); // Reset heure
            setStatut('');
            setMedecinId('');
            setError(null);
            
           
        } catch (err) {
            console.error(err);
            setError('Erreur lors de l\'ajout du rendez-vous');
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
            <h1 className="text-xl font-semibold text-gray-700 mb-4">Ajouter un Rendez-vous</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                    type="date" 
                    placeholder="Date du rendez-vous" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <input 
                    type="time" 
                    placeholder="Heure du rendez-vous" 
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
                    {medecins.map(medecin => (
                        <option key={medecin.id} value={medecin.id}>
                            Dr. {medecin.firstName} {medecin.lastName}
                        </option>
                    ))}
                </select>
                <button 
                    type="submit" 
                    className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Ajouter Rendez-vous
                </button>
            </form>
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {successMessage && <p className="text-green-500 mt-4">{successMessage}</p>}
        </div>
    );
};

export default RendezVousForm;
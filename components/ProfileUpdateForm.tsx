import { useState } from 'react';
import axios from 'axios';

const ProfileUpdateForm = ({ patientData, onClose }) => {
    const [firstName, setFirstName] = useState(patientData.firstName);
    const [lastName, setLastName] = useState(patientData.lastName);
    const [email, setEmail] = useState(patientData.email);
    const [phone, setPhone] = useState(patientData.phone);
    const [birthDate, setBirthDate] = useState(patientData.birthDate);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const updatedData = { firstName, lastName, email, phone, birthDate };

        try {
            await axios.put(`http://localhost:3001/patients/${patientData.id}`, updatedData);
            setSuccessMessage('Profil mis à jour avec succès !');
            setError(null);
            onClose();
        } catch (err) {
            console.error(err);
            setError('Erreur lors de la mise à jour du profil');
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
            <h1 className="text-xl font-semibold text-gray-700 mb-4">Modifier le Profil</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                    type="text" 
                    placeholder="Prénom" 
                    value={firstName} 
                    onChange={(e) => setFirstName(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <input 
                    type="text" 
                    placeholder="Nom" 
                    value={lastName} 
                    onChange={(e) => setLastName(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <input 
                    type="tel" 
                    placeholder="Téléphone" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <input 
                    type="date" 
                    placeholder="Date de naissance" 
                    value={birthDate} 
                    onChange={(e) => setBirthDate(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                <button 
                    type="submit" 
                    className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Mettre à jour le Profil
                </button>
            </form>
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {successMessage && <p className="text-green-500 mt-4">{successMessage}</p>}
        </div>
    );
};

export default ProfileUpdateForm;
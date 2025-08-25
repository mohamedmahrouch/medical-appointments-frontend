'use client';
import { useState } from 'react';
import axios from 'axios';

const PatientForm = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [password, setPassword] = useState('');
    const [rendezVous, setRendezVous] = useState('');
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const patientData = { firstName, lastName, email, phone, birthDate, password};

        try {
            const response = await axios.post('http://localhost:3001/auth/register-patient', patientData);
            setSuccessMessage('Patient ajouté avec succès !');
            setFirstName('');
            setLastName('');
            setEmail('');
            setPhone('');
            setBirthDate('');
            setPassword('');
            setError(null);
        } catch (err) {
            console.error(err);

        }
    };

    return (
        <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-10">
            <h1 className="text-xl font-semibold text-gray-700 mb-4">Ajouter un Patient</h1>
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
                    type="text" 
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
                <input 
                    type="password" 
                    placeholder="Mot de passe" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    className="text-black w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required 
                />
                {/* <input 
                    type="text" 
                    placeholder="Rendez-vous (si applicable)" 
                    value={rendezVous} 
                    onChange={(e) => setRendezVous(e.target.value)} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                /> */}
                <button 
                    type="submit" 
                    className=" w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Ajouter Patient
                </button>
            </form>
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {successMessage && <p className="text-green-500 mt-4">{successMessage}</p>}
        </div>
    );
};

export default PatientForm;

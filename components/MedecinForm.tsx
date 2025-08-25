'use client';
import { useState } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const MedecinForm = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('@gmail.com');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const medecinData = { firstName, lastName, email, phone, birthDate, password };
    setError(null);
    setSuccessMessage('');

    try {
      const response = await axios.post('http://localhost:3001/auth/register-medecin', medecinData);
      const idMedecinconde = response.data.access_token;
                      const decoded = jwtDecode(idMedecinconde);
                      const medecinId = decoded?.sub;
      setSuccessMessage('Médecin ajouté avec succès !');

      if (image) {
        console.log(image);
        const formData = new FormData();
        formData.append('photo', image);

        try {
          await axios.post(`http://localhost:3001/medecin/${medecinId}/upload-photo`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          setSuccessMessage('Médecin et image ajoutés avec succès !');
        } catch (uploadError) {
          console.error('Error uploading image:', uploadError);
          setError('Erreur lors de l’envoi de l’image');
        }
        
      }

      // Réinitialisation des champs après le succès
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setBirthDate('');
      setPassword('');
      setImage(null);
      setPreviewUrl('');
    } catch (err) {
      console.error('Error adding medecin:', err);
      setError('Erreur lors de l’ajout du médecin');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden md:flex">
          {/* Section image */}
          <div className="md:w-2/5 bg-blue-600 p-8 text-white flex flex-col justify-center items-center">
            <div className="mb-4">
              <svg className="w-32 h-32" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="40" y="40" width="120" height="140" fill="white" />
                <path d="M60 60 H140" stroke="#1E40AF" strokeWidth="4" />
                <path d="M60 80 H140" stroke="#1E40AF" strokeWidth="2" />
                <path d="M60 100 H140" stroke="#1E40AF" strokeWidth="2" />
                <circle cx="100" cy="140" r="20" fill="#1E40AF" />
                <path d="M85 140 H115 M100 125 V155" stroke="white" strokeWidth="4" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-4">Inscription Médecin</h2>
            <p className="text-blue-100 text-center">
              Rejoignez notre plateforme médicale et gérez vos patients efficacement.
            </p>
          </div>

          {/* Section formulaire */}
          <div className="md:w-3/5 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Champs de texte */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm-black font-medium text-gray-700 mb-1">Prénom</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm-black font-medium text-gray-700 mb-1">Nom</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 text-black py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              {/* Autres champs */}
              <div>
                <label className="block text-sm-black font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm-black font-medium text-gray-700 mb-1">Téléphone</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm-black font-medium text-gray-700 mb-1">Date de naissance</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm-black font-medium text-gray-700 mb-1">Mot de passe</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Téléchargement de fichier */}
              <div>
                <label className="block text-sm-black font-medium text-gray-700 mb-1">Image du diplôme</label>
                <div className="mt-1 flex justify-center text-black px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                  <div className="space-y-1 text-center-black">
                    {previewUrl ? (
                      <div className="mb-4">
                        <img src={previewUrl} alt="Aperçu du diplôme" className="mx-auto h-32 w-auto object-contain text-black" />
                      </div>
                    ) : (
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    <div className="flex text-sm text-gray-600">
                      <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                        <span>Télécharger un fichier</span>
                        <input
                          type="file"
                          className="sr-only"
                          accept="image/*"
                          onChange={handleImageChange}
                          required
                        />
                      </label>
                      <p className="pl-1">ou glisser-déposer</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF jusqu'à 10MB</p>
                  </div>
                </div>
              </div>

              {/* Bouton d'envoi */}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Créer mon compte
              </button>
            </form>

            {/* Gestion des messages */}
            {error && <div className="mt-4 bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>}
            {successMessage && <div className="mt-4 bg-green-50 text-green-600 p-4 rounded-lg">{successMessage}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedecinForm;

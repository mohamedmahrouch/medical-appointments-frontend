
import Footer from '@/components/Footer';
import Header from '@/components/header';


import PatientForm from '@/components/PatientForm';

const Patients = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* En-tête */}
            <Header />

            {/* Contenu principal */}
            <main className="flex-grow container mx-auto px-6 py-10">
                <PatientForm />
            </main>

            {/* Pied de page */}
            <Footer />
        </div>
    );
};

export default Patients;

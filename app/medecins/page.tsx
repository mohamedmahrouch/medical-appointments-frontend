
import Footer from '@/components/Footer';
import Header from '@/components/header';


import MedecinForm from '@/components/MedecinForm';

const Medecins = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* En-tête */}
            <Header />

            {/* Contenu principal */}
            <main className="flex-grow container mx-auto px-6 py-10">
                
                <MedecinForm />
            </main>

            {/* Pied de page */}
            <Footer />
        </div>
    );
};

export default Medecins;

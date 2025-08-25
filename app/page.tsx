import Footer from "@/components/Footer";
import Header from "@/components/header";
import Link from 'next/link';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-6 py-10 text-center">
                <h2 className="text-3xl font-bold text-blue-600 mb-6">
                    Bienvenue dans le système de gestion des rendez-vous médicaux
                </h2>
                <div className="mb-6">
                    <img 
                        src="https://www.expert-activ.com/wp-content/uploads/2019/12/Comment-realiser-des-prises-de-rendez-vous-efficace-avec-des-prospects-.jpg" 
                        alt="Gestion des rendez-vous médicaux" 
                        className="mx-auto rounded-lg shadow-lg"
                    />
                </div>
                <p className="text-3xl font-bold text-blue-600 mb-6">
                    Simplifiez la gestion des rendez-vous entre médecins et patients grâce à une plateforme moderne et facile à utiliser.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="rounded-lg overflow-hidden shadow-lg">
                        <img 
                            src="https://medical-rh.com/wp-content/uploads/medecin-specialiste-medical-rh_.jpg"
                            alt="Médecins"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-lg">
                        <img 
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvIs022pxt2Pxy6btaBozXjyrfT2uYXVXc5w&s"
                            alt="Patients"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="rounded-lg overflow-hidden shadow-lg">
                        <img 
                            src="https://hopitaldemontrealpourenfants.ca/wp-content/uploads/2023/04/patient-and-family-centred-care.jpg"
                            alt="Rendez-vous"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
                <div className="mt-6">

                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Home;
const Footer = () => (
  <footer className="bg-blue-600 text-white py-6 mt-auto">
    <div className="container mx-auto px-4 text-center">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Gestion des Rendez-vous Médicaux. 
        Tous droits réservés.
      </p>
    </div>
  </footer>
);

export default Footer;
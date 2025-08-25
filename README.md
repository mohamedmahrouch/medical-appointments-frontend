# Système de Gestion des Rendez-vous Médicaux

Une application web moderne pour la gestion des rendez-vous médicaux, développée avec Next.js et Tailwind CSS.

## 🏥 Fonctionnalités

- **Authentification Multi-utilisateurs**
  - Connexion pour médecins
  - Connexion pour patients
  - Connexion pour infirmières

- **Gestion des Rendez-vous**
  - Prise de rendez-vous
  - Modification des rendez-vous
  - Annulation des rendez-vous
  - Consultation de l'historique

- **Tableaux de Bord Personnalisés**
  - Dashboard médecin
  - Dashboard patient
  - Dashboard infirmière

## 🚀 Technologies Utilisées

- **Frontend**
  - Next.js 13+
  - Tailwind CSS
  - TypeScript
  - React

## 💻 Installation

1. Clonez le repository
```bash
git clone https://github.com/mohamedmahrouch/medical-appointments-frontend.git
```

2. Installez les dépendances
```bash
npm install
```

3. Lancez le serveur de développement
```bash
npm run dev
```

4. Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur

## 🛠️ Structure du Projet

```
app/
├── auth/           # Pages d'authentification
├── medecins/       # Interface médecin
├── patients/       # Interface patient
├── infiermiers/    # Interface infirmière
└── Rendez-vous/    # Gestion des rendez-vous

components/         # Composants réutilisables
styles/            # Styles globaux
types/             # Types TypeScript
utils/             # Utilitaires et helpers
```

## 👥 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou soumettre une pull request.


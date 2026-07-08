import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import PersonCard from "./PersonCard";

function App() {
  const personnes = [
    {
      nom: "Arosy",
      presentation:
        "Etudiant en informatique passionné par le développement web et les nouvelles technologies.",
      email: "jean@gmail.com",
      github: "https://github.com/jeandupont",
    },
    {
      nom: "Avotra",
      presentation:
        "Developpeur Backend spécialisé dans les API REST et les bases de données.",
      email: "marie@gmail.com",
      github: "https://github.com/mariemartin",
    },
    {
      nom: "Voary Ndrina",
      presentation:
        "Anlyste malware et passionné par la cybersécurité.",
      email: "voary@gmail.com",
      github: "https://github.com/voaryndrina",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-10">
        Notre équipe
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {personnes.map((personne) => (
          <PersonCard
            key={personne.email}
            nom={personne.nom}
            presentation={personne.presentation}
            email={personne.email}
            github={personne.github}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

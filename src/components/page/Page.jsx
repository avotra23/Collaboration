import React from 'react';
import PersonCard from '../Widget/PersonCard.jsx';
import LoadingButton from '../Widget/loadingBtn.jsx';


function CollaborationPage() {
  const personnes = [
      {
        nom: "Arosy",
        presentation:
          "Etudiant en informatique passionné par le développement web et les nouvelles technologies.",
        email: "jean@gmail.com",
        github: "https://github.com/avotra23/Collaboration.git",
      },
      {
        nom: "Manda Avotriniaina",
        presentation:
          "Developpeur Backend spécialisé dans les API REST et les bases de données.",
        email: "avotramanda23@gmail.com",
        github: "https://github.com/avotra23",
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-bouncing">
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
      <div className="flex justify-center mt-10">
        <LoadingButton isLoading={true}>Loading...</LoadingButton>
      </div>
    </div>
  );
}
export default CollaborationPage
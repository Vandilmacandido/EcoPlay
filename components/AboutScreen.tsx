
import React from 'react';

interface AboutScreenProps {
  goBack: () => void;
}

const AboutScreen: React.FC<AboutScreenProps> = ({ goBack }) => {
  return (
    <div className="flex flex-col h-full text-center p-4 animate-fade-in">
      <h1 className="text-3xl font-black text-green-700 mb-6">Sobre o EcoPlay</h1>

      <div className="text-left bg-green-100 p-6 rounded-2xl shadow-inner space-y-4 text-green-800">
        <p>
          O <strong>EcoPlay</strong> foi criado para ser um pequeno companheiro na sua jornada por um planeta mais saudável. Acreditamos que pequenas ações, como reciclar corretamente, podem gerar grandes mudanças.
        </p>
        <p>
          Cada dica que você vê é um passo a mais na direção de um futuro sustentável. Continue coletando pontos e compartilhando o conhecimento!
        </p>
        <div className="text-center pt-4">
          <p className="font-bold">Criado por:</p>
          <p className="text-lg text-green-600">Vandilma Santos 🌿</p>
        </div>
      </div>

      <button
        onClick={goBack}
        className="mt-8 bg-green-500 text-white font-bold py-3 px-6 rounded-full text-lg shadow-lg hover:bg-green-600 transition-all transform hover:scale-105 active:scale-100 self-center"
      >
        Voltar
      </button>
    </div>
  );
};

export default AboutScreen;

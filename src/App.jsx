import React from 'react';
import Header from './components/Header/Header';
import Container from './components/Container/Container';
import TeamCard from './components/TeamCard/TeamCard';

function App() {
  return (
    <div>
      <Header title="Lista de Times de Futebol" />
      
      <Container>
        {/* Passando dados via Props */}
        <TeamCard name="Flamengo" stadium="Maracanã" color="red" />
        <TeamCard name="Palmeiras" stadium="Allianz Parque" color="green" />
        <TeamCard name="Corinthians" stadium="Neo Química Arena" color="black" />
        <TeamCard name="São Paulo" stadium="Morumbi" color="red" />
        <TeamCard name="Grêmio" stadium="Arena do Grêmio" color="blue" />
        <TeamCard name="Cruzeiro" stadium="Mineirão" color="blue" />
      </Container>
    </div>
  );
}

export default App;
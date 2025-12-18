import React from 'react';
import './TeamCard.css';

function TeamCard({ name, stadium, color }) {
  return (
    <div className="team-card" style={{ borderLeft: `8px solid ${color}` }}>
      <h3>{name}</h3>
      <p><strong>Estádio:</strong> {stadium}</p>
    </div>
  );
}

export default TeamCard;
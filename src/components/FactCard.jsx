import React from 'react';

const FactCard = ({ fact, isLoading, error }) => {
  if (isLoading) {
    return <div className="fact-card"><p>Loading a new fact...</p></div>;
  }

  if (error) {
    return <div className="fact-card"><p style={{ color: 'red' }}>{error}</p></div>;
  }

  return (
    <div className="fact-card">
      <p>"{fact}"</p>
    </div>
  );
};

export default FactCard;

import React from 'react';

const FactButton = ({ onClick, disabled }) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {disabled ? 'Loading...' : 'New Fact'}
    </button>
  );
};

export default FactButton;

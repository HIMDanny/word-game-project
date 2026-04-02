import React from 'react';

function RestartGameButton({ onClick }) {
  return (
    <button
      className="restart-game-button"
      onClick={onClick}
    >
      Restart game
    </button>
  );
}

export default RestartGameButton;

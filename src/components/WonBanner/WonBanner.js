import React from 'react';
import Banner from '../Banner/Banner';
import RestartGameButton from '../RestartGameButton/RestartGameButton';

function WonBanner({ numOfGuesses, onRestart }) {
  return (
    <Banner status="happy">
      <p>
        <strong>Congratulations!</strong> Got it in&nbsp;
        <strong>
          {numOfGuesses === 1 ? '1 guess' : `${numOfGuesses} guesses`}
        </strong>
        .
      </p>
      <RestartGameButton onClick={onRestart} />
    </Banner>
  );
}

export default WonBanner;

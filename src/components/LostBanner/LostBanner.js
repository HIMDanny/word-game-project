import React from 'react';
import Banner from '../Banner/Banner';
import RestartGameButton from '../RestartGameButton/RestartGameButton';

function LostBanner({ answer, onRestart }) {
  return (
    <Banner status="sad">
      <p>
        Sorry, the correct answer is <strong>{answer}</strong>.
      </p>
      <RestartGameButton onClick={onRestart} />
    </Banner>
  );
}

export default LostBanner;

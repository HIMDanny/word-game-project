import { useState } from 'react';

import { NUM_OF_GUESSES_ALLOWED } from '../../constants';
import { WORDS } from '../../data';
import { sample } from '../../utils';
import GuessInputForm from '../GuessInputForm';
import GuessResults from '../GuessResults';
import LostBanner from '../LostBanner/LostBanner';
import WonBanner from '../WonBanner/WonBanner';
import Keyboard from '../Keyboard/Keyboard';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);

  function addGuess(tentativeGuess) {
    setGuesses([...guesses, tentativeGuess]);
  }

  const status = getGameStatus(guesses, answer);

  const isGameFinished = status !== 'running';

  return (
    <>
      <GuessResults
        guesses={guesses}
        answer={answer}
      />
      <GuessInputForm
        disabled={isGameFinished}
        onSubmit={addGuess}
      />
      <Keyboard
        guesses={guesses}
        answer={answer}
      />
      {status === 'won' ? <WonBanner numOfGuesses={guesses.length} /> : null}
      {status === 'lost' ? <LostBanner answer={answer} /> : null}
    </>
  );
}

function getGameStatus(guesses, answer) {
  if (guesses.at(-1) === answer) {
    return 'won';
  }

  if (guesses.length >= NUM_OF_GUESSES_ALLOWED) {
    return 'lost';
  }

  return 'running';
}

export default Game;

import { useState } from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInputForm from '../GuessInputForm';
import GuessResults from '../GuessResults';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = useState([]);

  function addGuess(tentativeGuess) {
    setGuesses([...guesses, tentativeGuess]);
  }

  return (
    <>
      <GuessResults
        guesses={guesses}
        answer={answer}
      />
      <GuessInputForm onSubmit={addGuess} />
    </>
  );
}

export default Game;

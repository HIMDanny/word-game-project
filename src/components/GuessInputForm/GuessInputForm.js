import { useState } from 'react';

function GuessInputForm() {
  const [guess, setGuess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    console.log({ guess });

    setGuess('');
  }

  return (
    <form
      className="guess-input-wrapper"
      onSubmit={handleSubmit}
    >
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        required
        pattern="[a-zA-Z]{5}"
        title="5-letter word"
        maxLength={5}
        value={guess}
        onChange={(event) => setGuess(normalizeGuess(event.target.value))}
      />
    </form>
  );
}

function normalizeGuess(guess) {
  const onlyLetters = guess.replace(/[^a-zA-Z]/g, '');

  return onlyLetters.toUpperCase();
}

export default GuessInputForm;

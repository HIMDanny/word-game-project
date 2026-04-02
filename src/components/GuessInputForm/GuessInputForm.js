import { useState } from 'react';

function GuessInputForm({ disabled = false, onSubmit }) {
  const [tentativeGuess, setTentativeGuess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit(tentativeGuess);

    setTentativeGuess('');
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
        disabled={disabled}
        required
        pattern="[a-zA-Z]{5}"
        title="5-letter word"
        maxLength={5}
        value={tentativeGuess}
        onChange={(event) =>
          setTentativeGuess(normalizeGuess(event.target.value))
        }
      />
    </form>
  );
}

function normalizeGuess(guess) {
  const onlyLetters = guess.replace(/[^a-zA-Z]/g, '');

  return onlyLetters.toUpperCase();
}

export default GuessInputForm;

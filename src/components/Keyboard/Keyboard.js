import React from 'react';
import { KEYBOARD_ROWS } from '../../constants';
import { checkGuess } from '../../game-helpers';

function Keyboard({ guesses, answer }) {
  const lettersStatus = getLettersStatus(guesses, answer);

  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, index) => (
        <div
          key={index}
          className="keyboard-row"
        >
          {row.map((letter) => {
            const status = lettersStatus.get(letter);

            return (
              <span
                key={letter}
                className={['keyboard-key', status].join(' ').trim()}
              >
                {letter}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;

function getLettersStatus(guesses, answer) {
  return guesses.reduce((acc, guess) => {
    const results = checkGuess(guess, answer);

    for (const result of results) {
      if (acc.has(result.letter) && acc.get(result.letter) === 'correct') {
        continue;
      }

      acc.set(result.letter, result.status);
    }

    return acc;
  }, new Map());
}

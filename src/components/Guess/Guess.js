import React from 'react';
import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

function Guess({ value = '', answer }) {
  const result = checkGuess(value, answer) ?? [];

  return (
    <p className="guess">
      {range(5).map((index) => (
        <Cell
          key={index}
          letter={result[index]?.letter}
          status={result[index]?.status}
        />
      ))}
    </p>
  );
}

function Cell({ letter = '', status = '' }) {
  return <span className={['cell', status].join(' ').trim()}>{letter}</span>;
}

export default Guess;

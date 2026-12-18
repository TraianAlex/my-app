import React, { useState } from 'react';
import { PlayNumber } from './PlayNumber';
import { StarsDisplay } from './StarsDisplay';
import { PlayAgain } from './PlayAgain';
import { utils } from './utils';
import { useGameState } from './use-game-state';
import './StarMatch.scss';

const Game = (props) => {
  const { range, sum } = utils;
  const {
    stars,
    availableNums,
    candidateNums,
    secondsLeft,
    setGameState,
  } = useGameState();

  const candidatesAreWrong = sum(candidateNums) > stars;
  const gameStatus =
    availableNums.length === 0 ? 'won' : secondsLeft === 0 ? 'lost' : 'active';

  const numberStatus = (number) => {
    if (!availableNums.includes(number)) {
      return 'used';
    }
    if (candidateNums.includes(number)) {
      return candidatesAreWrong ? 'wrong' : 'candidate';
    }
    return 'available';
  };

  const onNumberClick = (number, currentStatus) => {
    if (gameStatus !== 'active' || currentStatus === 'used') {
      return;
    }
    const newCandidatesNums =
      currentStatus === 'available'
        ? [...candidateNums, number]
        : candidateNums.filter((cn) => cn !== number);

    setGameState(newCandidatesNums);
  };

  return (
    <div className="star-match">
      <div className="star-panel">
        <h1>Star Match</h1>
        <p className="star-help">
          Pick 1 or more numbers that sum to the number of stars
        </p>
        <div
          className={`star-timer${
            gameStatus === 'active' && secondsLeft <= 3 ? ' is-urgent' : ''
          }${gameStatus !== 'active' ? ' is-complete' : ''}`}
        >
          Time Remaining: {secondsLeft}
        </div>
        <div className="star-body">
          <div className="star-left">
            {gameStatus !== 'active' ? (
              <PlayAgain onClick={props.startNewGame} gameStatus={gameStatus} />
            ) : (
              <StarsDisplay count={stars} />
            )}
          </div>
          <div className="star-right">
            {range(1, 9).map((number) => (
              <PlayNumber
                key={number}
                status={numberStatus(number)}
                number={number}
                disabled={gameStatus !== 'active'}
                onClick={onNumberClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const StarMatch = () => {
  const [gameId, setGameId] = useState(1);

  return <Game key={gameId} startNewGame={() => setGameId(gameId + 1)} />;
};

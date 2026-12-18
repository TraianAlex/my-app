import React from 'react';
import { Button } from 'react-bootstrap';

export const PlayAgain = (props) => (
  <div className={`game-done is-${props.gameStatus}`}>
    <div className="message">
      {props.gameStatus === 'lost' ? 'Game Over' : 'Nice'}
    </div>
    <p className="game-done-note">
      {props.gameStatus === 'lost'
        ? 'Time ran out before every number was used.'
        : 'You matched every star.'}
    </p>
    <Button className="star-play-again" onClick={props.onClick}>
      Play Again
    </Button>
  </div>
);

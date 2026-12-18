import React from 'react';

export const PlayNumber = (props) => (
  <button
    type="button"
    className={`number number-${props.status}`}
    onClick={() => props.onClick(props.number, props.status)}
    disabled={props.disabled || props.status === 'used'}
    aria-pressed={props.status === 'candidate' || props.status === 'wrong'}
    aria-label={`Number ${props.number}, ${props.status}`}
  >
    {props.number}
  </button>
);

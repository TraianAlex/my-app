import React, { useState, useMemo, memo } from 'react';
import levenshtein from 'levenshtein';
import './Summary.scss';
import { CornerButton } from './CornerButton';
import { BoardCard } from './Card';

type SummaryProps = {
  cards: Record<string, BoardCard>;
};

export const Summary = memo(
  ({ cards }: SummaryProps) => {
    const [position, setPosition] = useState('top-right');

    const cardsArray = Object.values(cards);
    const cardsKeysLength = Object.keys(cards).length;

    const distances = useMemo(() => {
      const distanceCals = { max: 0, min: 100000 };
      cardsArray.forEach((currentCard) => {
        cardsArray.forEach((compareCard) => {
          if (compareCard === currentCard) {
            return;
          }
          const distance = new levenshtein(
            currentCard.label,
            compareCard.label,
          );

          distanceCals.max = Math.max(distanceCals.max, distance.distance);
          distanceCals.min = Math.min(distanceCals.min, distance.distance);
        });
      });
      return distanceCals;
    }, [cardsArray]);

    const canCompare = cardsKeysLength > 1;

    return (
      <div className={`Summary Summary-${position}`}>
        <p className="Summary-count">
          {cardsKeysLength} {cardsKeysLength === 1 ? 'card' : 'cards'}
        </p>
        <p className="Summary-stat">
          <span>Max difference</span>
          <strong>{canCompare ? distances.max : '—'}</strong>
        </p>
        <p className="Summary-stat">
          <span>Min difference</span>
          <strong>{canCompare ? distances.min : '—'}</strong>
        </p>

        <CornerButton
          setPosition={setPosition}
          corner="top-right"
          position={position}
        />
        <CornerButton
          setPosition={setPosition}
          corner="top-left"
          position={position}
        />
        <CornerButton
          setPosition={setPosition}
          corner="bottom-left"
          position={position}
        />
        <CornerButton
          setPosition={setPosition}
          corner="bottom-right"
          position={position}
        />
      </div>
    );
  },
);

import React, { memo } from 'react';

export type BoardCard = {
  id: string;
  label: string;
  position: {
    left: number;
    top: number;
  };
};

type CardProps = {
  card: BoardCard;
  onDragStart: (dragOffset: { x: number; y: number }) => void;
  onDragEnd: () => void;
  onDoubleClick: () => void;
};

export const Card = memo(
  ({ card, onDragStart, onDragEnd, onDoubleClick }: CardProps) => {
    const setClickOffset = (ev: React.MouseEvent<HTMLDivElement>) => {
      const rect = ev.currentTarget.getBoundingClientRect();
      onDragStart({
        x: ev.clientX - rect.left,
        y: ev.clientY - rect.top,
      });
    };

    return (
      <div
        onMouseDown={setClickOffset}
        onMouseUp={onDragEnd}
        onDoubleClick={onDoubleClick}
        className="board-card text-break"
        role="button"
        tabIndex={0}
        aria-label={card.label}
        style={{
          position: 'absolute',
          left: card.position.left,
          top: card.position.top,
        }}
        key={card.id}
      >
        {card.label}
      </div>
    );
  },
);

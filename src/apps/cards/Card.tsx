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
      const clickOffset = {
        x: ev.clientX - parseFloat(ev.currentTarget.style.left),
        y: ev.clientY - parseFloat(ev.currentTarget.style.top),
      };
      onDragStart(clickOffset);
    };

    return (
      <div
        onMouseDown={setClickOffset}
        onMouseUp={onDragEnd}
        onDoubleClick={onDoubleClick}
        className="p-3 bg-white text-break"
        style={{
          maxWidth: '250px',
          position: 'absolute',
          left: card.position.left,
          top: card.position.top,
          cursor: 'move',
          userSelect: 'none',
          fontSize: '18px',
        }}
        key={card.id}
      >
        {card.label}
      </div>
    );
  },
);

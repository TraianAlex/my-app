import React, { memo } from 'react';

type CornerButtonProps = {
  corner: string;
  setPosition: (position: string) => void;
  position: string;
};

export const CornerButton = memo(
  ({ corner, setPosition, position }: CornerButtonProps) => {
    return (
      <div
        onClick={() => setPosition(corner)}
        className={`arrow arrow-${corner} ${position === corner ? 'd-none' : ''}`}
      />
    );
  },
);

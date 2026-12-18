import React, { memo } from 'react';

type CornerButtonProps = {
  corner: string;
  setPosition: (position: string) => void;
  position: string;
};

const cornerLabel: Record<string, string> = {
  'top-right': 'Move summary to top right',
  'top-left': 'Move summary to top left',
  'bottom-left': 'Move summary to bottom left',
  'bottom-right': 'Move summary to bottom right',
};

const cornerMark: Record<string, string> = {
  'top-right': '↗',
  'top-left': '↖',
  'bottom-left': '↙',
  'bottom-right': '↘',
};

export const CornerButton = memo(
  ({ corner, setPosition, position }: CornerButtonProps) => {
    return (
      <button
        type="button"
        aria-label={cornerLabel[corner]}
        onClick={() => setPosition(corner)}
        className={`arrow arrow-${corner} ${position === corner ? 'd-none' : ''}`}
      >
        {cornerMark[corner]}
      </button>
    );
  },
);

import React, { memo } from 'react';

type AddButtonProps = {
  onClick: () => void;
};

export const AddButton = memo(({ onClick }: AddButtonProps) => {
  return (
    <button type="button" onClick={onClick} className="card-add-button">
      Add card
    </button>
  );
});

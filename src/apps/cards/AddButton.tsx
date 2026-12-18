import React, { memo } from 'react';
import { Button } from 'react-bootstrap';

type AddButtonProps = {
  onClick: () => void;
};

export const AddButton = memo(({ onClick }: AddButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className="rounded-circle bg-dark text-white"
      style={{
        height: 100,
        width: 100,
        position: 'absolute',
        bottom: 140,
        right: 100,
        fontSize: 20,
        cursor: 'pointer',
      }}
    >
      Add
    </Button>
  );
});

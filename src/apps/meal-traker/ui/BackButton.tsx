import React from 'react';
import { useNavigate } from 'react-router-dom';

export const BackButton = ({ className = '' }: { className?: string }) => {
  const navigate = useNavigate();

  return (
    <button
      className={`mt-5 mb-2 ${className}`.trim()}
      onClick={() => navigate(-1)}
    >
      Back
    </button>
  );
};

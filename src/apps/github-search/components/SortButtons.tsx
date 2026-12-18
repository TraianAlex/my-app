import React from 'react';
import { useProfile } from '../store/useProfile';

export function SortButtons() {
  const { profile, sortByName, sortByStars } = useProfile();

  return (
    <div className="github-sort">
      <span>Sort by</span>
      <button type="button" onClick={() => sortByName(profile)}>
        Alphabetical
      </button>
      <button type="button" onClick={() => sortByStars(profile)}>
        By Most Stars
      </button>
    </div>
  );
}

export default SortButtons;

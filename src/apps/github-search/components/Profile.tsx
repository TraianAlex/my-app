import React from 'react';
import Loader from '../../../common/components/Loader';
import SortButtons from './SortButtons';
import { useProfile } from '../store/useProfile';
import { ProfileCard } from './ProfileCard';
import { ProfileTable } from './ProfileTable';

export function Profile() {
  const { profile, loading, error, isCard, toggleView } = useProfile();

  if (loading) {
    return (
      <div className="github-search-status">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="github-search-status is-error" role="alert">
        {error}
      </div>
    );
  }

  if (profile.length === 0) {
    return (
      <div className="github-search-empty">
        Choose a demo organization or search for one to list its repositories.
      </div>
    );
  }

  return (
    <>
      <div className="github-search-toolbar">
        <div>
          <h2>{profile[0].owner.login}</h2>
          <p>
            Listing repositories for the user "{profile[0].owner.login}": found{' '}
            {profile.length} repositories
          </p>
        </div>
        <button
          type="button"
          className="github-view-toggle"
          onClick={() => toggleView(isCard)}
        >
          Toggle view
        </button>
      </div>
      {isCard && <SortButtons />}
      {isCard ? (
        <div className="github-cards">
          {profile.map((row) => (
            <ProfileCard row={row} key={row.id} />
          ))}
        </div>
      ) : (
        <ProfileTable />
      )}
    </>
  );
}

export default Profile;

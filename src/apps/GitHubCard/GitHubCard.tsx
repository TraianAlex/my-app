import React from 'react';
import { FormGithub } from './FormGithub';
import { CardList } from './CardList';
import { useGitApi } from './useGitApi';
import './github-card.scss';

export const GitHubCard = () => {
  const [profiles, userName, setUsername, handleSubmit] = useGitApi();

  return (
    <div className="github-card-page">
      <div className="github-card-shell">
        <FormGithub
          handleSubmit={handleSubmit}
          setUsername={setUsername}
          userName={userName}
        />
        <div className="github-card-results">
          <CardList profiles={profiles} />
        </div>
      </div>
    </div>
  );
};

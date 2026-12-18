import React from 'react';

export const ProfileCard = ({ row }) => (
  <article className="github-card">
    <h3>{row.name}</h3>
    <div className="github-card-stats">
      <span>{row.stargazers_count} stars</span>
      <span>{row.watchers_count} watching</span>
    </div>
    <p>{row.description || 'No description provided.'}</p>
    <a href={row.html_url || row.url} target="_blank" rel="noreferrer">
      {row.name}
    </a>
  </article>
);

import React from 'react';
import { useProfile } from '../store/useProfile';

export const ProfileTable = () => {
  const { profile, sortByName, sortByStars } = useProfile();

  return (
    <div className="github-table-wrap">
      <table className="github-table">
        <thead>
          <tr>
            <th className="is-sortable" onClick={() => sortByName(profile)}>
              Name ↕
            </th>
            <th>Description</th>
            <th className="is-sortable" onClick={() => sortByStars(profile)}>
              Total stargazers ↕
            </th>
            <th>Total watchers</th>
            <th>Link</th>
          </tr>
        </thead>
        <tbody>
          {profile.map((row) => (
            <tr key={row.id}>
              <td>{row.name}</td>
              <td>{row.description}</td>
              <td>{row.stargazers_count}</td>
              <td>{row.watchers_count}</td>
              <td>
                <a href={row.html_url || row.url} target="_blank" rel="noreferrer">
                  {row.name}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

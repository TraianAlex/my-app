import React from 'react';
import { useProfile } from '../store/useProfile';

const demoOrgs = ['octokit', 'engineyard', 'ministrycentered'];

export function SearchForm() {
  const { user, setUser, fetchProfile } = useProfile();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    fetchProfile(user);
  };

  const handleSelect = (org: string) => {
    setUser(org);
    fetchProfile(org);
  };

  return (
    <section className="github-search-hero">
      <p className="github-search-kicker">GitHub</p>
      <h1>Repo Lister</h1>
      <p>Search an organization, then sort the repositories or switch the view.</p>
      <div className="github-search-demos">
        {demoOrgs.map((org) => (
          <button key={org} type="button" onClick={() => handleSelect(org)}>
            {org}
          </button>
        ))}
      </div>
      <form className="github-search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search Users/Orgs"
          aria-label="Search Users/Orgs"
          value={user}
          onChange={(event) => setUser(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </section>
  );
}

export default SearchForm;

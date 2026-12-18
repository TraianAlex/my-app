import React from 'react';

const suggestions = [
  'TraianAlex',
  'gaearon',
  'sophiebits',
  'bvaughn',
  'sebmarkbage',
];

export const FormGithub = ({ userName, setUsername, handleSubmit }) => {
  return (
    <section className="github-card-search">
      <h1>GitHub Cards</h1>
      <p>Add a GitHub username to load the profile and repositories.</p>
      <div className="github-card-demos">
        {suggestions.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setUsername(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <form className="github-card-form" onSubmit={handleSubmit}>
        <input
          id="text"
          type="text"
          value={userName}
          onChange={({ target }) => setUsername(target.value)}
          placeholder="GitHub username"
          aria-label="GitHub username"
          required
        />
        <button type="submit">Add card</button>
      </form>
    </section>
  );
};

import React from 'react';
import { GitProvider } from './store/GitProvider';
import SearchForm from './components/SearchForm';
import Profile from './components/Profile';
import './github-search.scss';

export const GithubSearch = () => {
  return (
    <div className="github-search">
      <div className="github-search-shell">
        <GitProvider>
          <SearchForm />
          <Profile />
        </GitProvider>
      </div>
    </div>
  );
};

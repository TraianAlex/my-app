import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import firebase from '../firebase/firebase';
import '../../apps/members-only/members-only.scss';

export const NavMembers = ({ user }: { user: { email?: string | null } | null }) => {
  const navigate = useNavigate();

  const onClickSignOut = async () => {
    firebase.auth().signOut();
    navigate('/sign-in');
  };

  return (
    <nav className="members-only members-nav">
      <div className="members-nav-links">
        <Link to={user ? '/members-only' : '/sign-in'}>My Groups</Link>
        <Link to={user ? '/photo-sharing' : '/sign-in'}>Photo Sharing</Link>
      </div>
      {user ? (
        <div className="members-nav-user">
          <p>{user.email}</p>
          <button
            type="button"
            className="members-sign-out"
            onClick={onClickSignOut}
          >
            Sign Out
          </button>
        </div>
      ) : null}
    </nav>
  );
};

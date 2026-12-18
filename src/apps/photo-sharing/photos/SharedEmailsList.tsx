import React, { useState } from 'react';
import { useProtectedResource } from '../../../common/hooks/data';

export const SharedEmailsList = ({ emails, onShare }) => {
  const [inviteEmailValue, setInviteEmailValue] = useState('');
  const { isLoading: isLoadingUsers, data: users } = useProtectedResource(
    '/photo-sharing/users',
    [],
  );
  const shared = Array.isArray(emails) ? emails : [];
  const shareUsers = Array.isArray(users) ? users : [];

  return (
    <div className="photo-share">
      <h3>{shared.length ? 'Shared with' : 'Not shared yet'}</h3>
      {shared.length > 0 && (
        <ul className="photo-share-list">
          {shared.map((user) => (
            <li key={user._id}>{user.email}</li>
          ))}
        </ul>
      )}
      <div className="photo-share-row">
        <select
          value={inviteEmailValue}
          onChange={(e) => setInviteEmailValue(e.target.value)}
          disabled={isLoadingUsers}
        >
          <option value="">
            {isLoadingUsers ? 'Loading users...' : 'Select a user to share with'}
          </option>
          {shareUsers.map((user) => (
            <option key={user._id} value={user.email}>
              {user.fullName} ({user.email})
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => {
            onShare(inviteEmailValue);
            setInviteEmailValue('');
          }}
        >
          Share
        </button>
      </div>
    </div>
  );
};

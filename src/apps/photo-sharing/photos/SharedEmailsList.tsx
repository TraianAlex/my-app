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
    <div className="mb-3">
      {shared.length ? <h3>Shared with:</h3> : <h3>No shared yet</h3>}
      {shared.map((user) => (
        <div key={user._id}>
          <p>{user.email}</p>
        </div>
      ))}
      <div className="d-flex justify-content-center m-auto pt-3 w-50 flex-wrap">
        <select
          className="flex-grow-1 flex-shrink-0 w-100 mr-1 mb-2"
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
          className="flex-grow-1 flex-shrink-0 w-10"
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

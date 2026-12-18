import React from 'react';
import { Link } from 'react-router-dom';

export const MyGroupsListItem = ({ group }) => (
  <article className="members-group-row">
    <Link className="members-group-link" to={`/members-only/groups/${group._id}`}>
      <h3>{group.name || 'Untitled group'}</h3>
      <p className="members-group-meta">
        Owned by {group.owner?.fullName || 'Unknown'} · {group.members?.length ?? 0}{' '}
        {group.members?.length === 1 ? 'member' : 'members'}
      </p>
    </Link>
  </article>
);

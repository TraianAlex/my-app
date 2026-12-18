import React from 'react';

export const GroupsList = ({
  isLoading,
  groups,
  ListItemComponent,
  groupName,
  kicker,
}) => (
  <section className="members-panel">
    <header className="members-panel-header">
      <div>
        <p className="members-kicker">{kicker}</p>
        <h2>{groupName}</h2>
      </div>
      {!isLoading && (
        <p className="members-count">
          {groups.length} {groups.length === 1 ? 'group' : 'groups'}
        </p>
      )}
    </header>
    {isLoading ? (
      <p className="members-status">Loading groups...</p>
    ) : groups.length === 0 ? (
      <p className="members-empty">No groups here yet.</p>
    ) : (
      <div className="members-rows">
        {groups.map((group) => (
          <ListItemComponent key={group._id} group={group} />
        ))}
      </div>
    )}
  </section>
);

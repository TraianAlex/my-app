import React from 'react';

export const RequestsListItem = ({ request, onAccept, onReject }) => (
  <article className="members-request">
    <h4>{request.userName?.fullName || request.userName}</h4>
    <div className="members-request-actions">
      <button type="button" onClick={() => onAccept(request._id)}>
        Accept
      </button>
      <button
        type="button"
        className="members-reject"
        onClick={() => onReject(request._id)}
      >
        Reject
      </button>
    </div>
  </article>
);

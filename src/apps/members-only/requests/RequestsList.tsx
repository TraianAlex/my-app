import React from 'react';
import { RequestsListItem } from './RequestsListItem';

export const RequestsList = ({ requests, onAccept, onReject }) => (
  <section className="members-section">
    <h3>Join Requests</h3>
    {requests?.length > 0 ? (
      <div className="members-requests">
        {requests.map((request) => (
          <RequestsListItem
            key={request._id}
            request={request}
            onAccept={onAccept}
            onReject={onReject}
          />
        ))}
      </div>
    ) : (
      <p className="members-empty">No pending requests</p>
    )}
  </section>
);

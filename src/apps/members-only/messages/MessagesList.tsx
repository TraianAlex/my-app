import React from 'react';
import { MessagesListItem } from './MessagesListItem';

export const MessagesList = ({ messages }) => (
  <section className="members-section">
    <h3>Messages</h3>
    {messages?.length > 0 ? (
      <div className="members-messages">
        {messages.map((message) => (
          <MessagesListItem key={message._id} message={message} />
        ))}
      </div>
    ) : (
      <p className="members-empty">No messages in this group yet</p>
    )}
  </section>
);

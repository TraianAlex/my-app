import React from 'react';

export const MessagesListItem = ({ message }) => (
  <article className="members-message">
    <div>
      <h4>{message.userName}</h4>
      <p>{message.text}</p>
    </div>
  </article>
);

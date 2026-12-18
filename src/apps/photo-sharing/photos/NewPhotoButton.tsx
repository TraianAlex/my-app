import React from 'react';
import { Link } from 'react-router-dom';

export const NewPhotoButton = () => (
  <Link to="/photo-sharing/upload-photo" aria-label="Upload a new photo">
    <div className="new-photo-button">
      <p className="plus-sign">+</p>
      <p className="new-photo-label">Add photo</p>
    </div>
  </Link>
);

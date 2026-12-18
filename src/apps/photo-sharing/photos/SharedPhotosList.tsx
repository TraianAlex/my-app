import React from 'react';
import { PhotosListItem } from './PhotosListItem';

export const SharedPhotosList = ({ isLoading, photos }) => {
  if (isLoading) {
    return <p>Loading...</p>;
  }

  const list = Array.isArray(photos) ? photos : [];

  if (list.length === 0) {
    return <p className="p-3 mb-0">No photos shared yet</p>;
  }

  return (
    <div className="photos-list">
      {list.map((photo) => (
        <PhotosListItem key={photo._id} photo={photo} />
      ))}
    </div>
  );
};

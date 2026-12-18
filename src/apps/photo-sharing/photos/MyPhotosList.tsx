import React from 'react';
import { PhotosListItem } from './PhotosListItem';
import { NewPhotoButton } from './NewPhotoButton';

export const MyPhotosList = ({ isLoading, photos }) => {
  if (isLoading) {
    return <p className="photo-status">Loading photos...</p>;
  }

  const list = Array.isArray(photos) ? photos : [];

  return (
    <>
      {list.length === 0 && (
        <p className="photo-empty">No photos uploaded</p>
      )}
      <div className="photos-list">
        {list.map((photo) => (
          <PhotosListItem key={photo._id} photo={photo} />
        ))}
        <NewPhotoButton />
      </div>
    </>
  );
};

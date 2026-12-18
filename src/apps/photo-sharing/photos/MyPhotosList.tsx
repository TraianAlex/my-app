import React from 'react';
import { PhotosListItem } from './PhotosListItem';
import { NewPhotoButton } from './NewPhotoButton';

export const MyPhotosList = ({ isLoading, photos }) => {
  if (isLoading) {
    return <p>Loading...</p>;
  }

  const list = Array.isArray(photos) ? photos : [];

  return (
    <div className="photos-list">
      {list.length === 0 ? (
        <p className="p-3 mb-0">No photos uploaded</p>
      ) : (
        list.map((photo) => <PhotosListItem key={photo._id} photo={photo} />)
      )}
      <NewPhotoButton />
    </div>
  );
};

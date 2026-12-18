import React from 'react';
import '../photo-sharing.scss';
import { useProtectedResource } from '../../../common/hooks/data';
import { MyPhotosList } from './MyPhotosList';
import { SharedPhotosList } from './SharedPhotosList';

export const BrowsePhotosPage = () => {
  const { isLoading: isLoadingMyPhotos, data: myPhotos } = useProtectedResource(
    `/photo-sharing/my-photos`,
    [],
  );
  const { isLoading: isLoadingSharedPhotos, data: sharedPhotos } =
    useProtectedResource(`/photo-sharing/shared`, []);
  const myPhotoCount = Array.isArray(myPhotos) ? myPhotos.length : 0;
  const sharedPhotoCount = Array.isArray(sharedPhotos) ? sharedPhotos.length : 0;

  return (
    <div className="photo-sharing photo-browse">
      <section className="photo-panel">
        <header className="photo-panel-header">
          <div>
            <p className="photo-kicker">Yours</p>
            <h2>My Photos</h2>
          </div>
          {!isLoadingMyPhotos && (
            <p className="photo-count">
              {myPhotoCount} {myPhotoCount === 1 ? 'photo' : 'photos'}
            </p>
          )}
        </header>
        <MyPhotosList isLoading={isLoadingMyPhotos} photos={myPhotos} />
      </section>
      <section className="photo-panel">
        <header className="photo-panel-header">
          <div>
            <p className="photo-kicker">Shared</p>
            <h2>Shared With Me</h2>
          </div>
          {!isLoadingSharedPhotos && (
            <p className="photo-count">
              {sharedPhotoCount} {sharedPhotoCount === 1 ? 'photo' : 'photos'}
            </p>
          )}
        </header>
        <SharedPhotosList
          isLoading={isLoadingSharedPhotos}
          photos={sharedPhotos}
        />
      </section>
    </div>
  );
};

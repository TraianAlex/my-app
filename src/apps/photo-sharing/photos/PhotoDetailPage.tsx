import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useUser } from '../../../common/auth';
import {
  useProtectedResource,
  postWithCredentials,
  deleteWithCredentials,
} from '../../../common/hooks/data';
import { SharedEmailsList } from './SharedEmailsList';
import { useConfirmDelete } from '../../../common/components/ConfirmDelete';
import '../photo-sharing.scss';

import { secret } from '../../../env';

export const PhotoDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [errorShare, setErrorShare] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const {
    error,
    isLoading,
    data: photo,
    setData: setPhoto,
  } = useProtectedResource(`/photo-sharing/photos/${id}`, {
    url: '',
    title: '',
    ownerId: { id: '' },
    sharedWith: [],
  });
  const { user } = useUser();
  const confirmDelete = useConfirmDelete();
  const userIsOwner = user?.uid === photo?.ownerId?.id;

  const shareWithEmail = async (email) => {
    if (!email) {
      toast('Please select a user to share with!');
      return;
    }
    const response = await postWithCredentials(
      `/photo-sharing/photos/${id}/shared-with`,
      {
        email,
      },
    );
    const updatedPhoto = await response.json();
    if (response.ok) {
      setPhoto(updatedPhoto);
      toast(`Shared with ${email}`);
    } else {
      setErrorShare(updatedPhoto.message);
    }
  };

  const deletePhoto = async () => {
    const confirmed = await confirmDelete(
      'Delete this photo? This cannot be undone.',
    );
    if (!confirmed) {
      return;
    }
    setIsDeleting(true);
    try {
      const response = await deleteWithCredentials(`/photo-sharing/photos/${id}`);
      const body = await response.json();
      if (response.ok) {
        toast(body.message || 'Photo deleted');
        navigate('/photo-sharing');
        return;
      }
      toast(body.message || 'Could not delete photo');
    } catch {
      toast('Could not delete photo');
    } finally {
      setIsDeleting(false);
    }
  };

  useEffect(() => {
    if (error || errorShare) {
      toast(error || errorShare);
      navigate('/photo-sharing');
    }
  }, [error, errorShare, navigate]);

  if (isLoading) {
    return (
      <div className="photo-sharing photo-page">
        <p className="photo-status">Loading photo...</p>
      </div>
    );
  }

  if (!photo?.url) {
    return (
      <div className="photo-sharing photo-page">
        <p className="photo-empty">Photo not found</p>
      </div>
    );
  }

  return (
    <div className="photo-sharing photo-page">
      <div className="photo-card">
        <Link className="photo-back" to="/photo-sharing">
          Back to photos
        </Link>
        <header className="photo-card-header">
          <div>
            <p className="photo-kicker">{userIsOwner ? 'Yours' : 'Shared'}</p>
            <h2>{photo.title}</h2>
          </div>
        </header>
        <img
          src={`${secret('REACT_APP_API')}/photo-sharing${photo.url}`}
          className="photo-detail-image"
          alt={photo.title}
        />
        {userIsOwner ? (
          <>
            <SharedEmailsList
              emails={photo.sharedWith}
              onShare={shareWithEmail}
            />
            <button
              className="photo-delete"
              type="button"
              onClick={deletePhoto}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete photo'}
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
};

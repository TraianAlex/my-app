import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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

export const PhotoDetailPage = () => {
  const navigate = useNavigate();
  // @ts-ignore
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
    // @ts-ignore
    const updatedPhoto = await response.json();
    // @ts-ignore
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
      // @ts-ignore
      const body = await response.json();
      // @ts-ignore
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
    return <p>Loading...</p>;
  }

  if (!photo?.url) {
    return <p className="p-3">Photo not found</p>;
  }

  return (
    <div
      className="photo-sharing justify-content-center m-auto py-3"
      style={{ minHeight: '75vh' }}
    >
      <h3>{photo.title}</h3>
      <img
        src={`${process.env.REACT_APP_API}/photo-sharing${photo.url}`}
        className="img-fluid mb-4"
        width="750"
        alt={photo.title}
      />
      <div>
        {userIsOwner ? (
          <>
            <SharedEmailsList
              emails={photo.sharedWith}
              onShare={shareWithEmail}
            />
            <button
              className="btn btn-danger mt-3"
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

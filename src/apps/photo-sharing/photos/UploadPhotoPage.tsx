import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { uploadFile } from '../../../common/hooks/data';
import '../photo-sharing.scss';

export const UploadPhotoPage = () => {
  const [titleValue, setTitleValue] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const navigate = useNavigate();

  const beginUpload = async () => {
    if (!titleValue || !selectedFile) {
      toast('Please introduce a title and select a picture to upload!');
      return;
    }
    const formData = new FormData();
    formData.append('title', titleValue);
    formData.append('file', selectedFile);
    const response = await uploadFile('/photo-sharing/upload', formData);
    if (!response) {
      toast('You need to be signed in to upload a photo.');
      return;
    }
    const data = await response.json();
    if (response.ok) {
      toast(data.message);
    }
    navigate('/photo-sharing');
  };

  return (
    <div className="photo-sharing photo-page">
      <div className="photo-card">
        <Link className="photo-back" to="/photo-sharing">
          Back to photos
        </Link>
        <header className="photo-card-header">
          <div>
            <p className="photo-kicker">Yours</p>
            <h2>Upload A New Photo</h2>
            <p className="photo-card-copy">
              Add a title and choose a PNG or JPEG image.
            </p>
          </div>
        </header>
        <label className="photo-field">
          <span>Title</span>
          <input
            type="text"
            placeholder="Enter a title for the new photo"
            value={titleValue}
            onChange={(e) => setTitleValue(e.target.value)}
          />
        </label>
        <div className="photo-field photo-file">
          <span>Photo</span>
          <Form.File
            label={selectedFile ? selectedFile.name : 'Choose File'}
            accept="image/png, image/jpeg, image/jpg"
            onChange={(e) => {
              const file = e.target.files[0];
              setSelectedFile(file);
            }}
            custom
          />
        </div>
        <button className="photo-submit" type="button" onClick={beginUpload}>
          Upload
        </button>
      </div>
    </div>
  );
};

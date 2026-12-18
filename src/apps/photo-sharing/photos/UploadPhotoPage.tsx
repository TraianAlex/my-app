import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { uploadFile } from '../../../common/hooks/data';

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
    <div
      className="photo-sharing justify-content-center m-auto w-50 pt-5"
      style={{ minHeight: '70vh' }}
    >
      <h3>Upload A New Photo</h3>
      <input
        type="text"
        placeholder="Enter a title for the new photo"
        className="w-100 mt-5 mb-2"
        value={titleValue}
        onChange={(e) => setTitleValue(e.target.value)}
      />
      <Form.File
        label="Choose File"
        className="w-100 mb-3"
        accept="image/png, image/jpeg, image/jpg"
        onChange={(e) => {
          const file = e.target.files[0];
          setSelectedFile(file);
        }}
        custom
      ></Form.File>
      <button className="w-100" onClick={beginUpload}>
        Upload
      </button>
    </div>
  );
};

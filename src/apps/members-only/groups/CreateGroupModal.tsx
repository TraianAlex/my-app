import React, { useState } from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { postWithCredentials } from '../../../common/hooks/data/postWithCredentials';

export const CreateGroupModal = ({ isOpen, onClose }) => {
  const [nameValue, setNameValue] = useState('');
  const navigate = useNavigate();

  const createGroup = async () => {
    if (!nameValue) {
      toast('Please type the group name!');
      return;
    }
    const response = await postWithCredentials('/members-only/groups', {
      name: nameValue,
    });
    const { newGroupId } = await response.json();
    navigate(`/members-only/groups/${newGroupId}`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="members-modal"
      overlayClassName="members-modal-overlay"
      contentLabel="Create Group"
    >
      <h2>Create Group</h2>
      <input
        type="text"
        placeholder="Enter Name for Group"
        value={nameValue}
        onChange={(e) => setNameValue(e.target.value)}
      />
      <div className="members-modal-actions">
        <button type="button" className="members-modal-cancel" onClick={onClose}>
          Cancel
        </button>
        <button type="button" onClick={createGroup}>
          Create Group
        </button>
      </div>
    </Modal>
  );
};

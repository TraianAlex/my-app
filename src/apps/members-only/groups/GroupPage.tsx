import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useUser } from '../../../common/auth';
import {
  useProtectedResource,
  postWithCredentials,
} from '../../../common/hooks/data';
import { MessagesList } from '../messages';
import { RequestsList } from '../requests';
import { useConfirmDelete } from '../../../common/components/ConfirmDelete';
import '../members-only.scss';

export const GroupPage = () => {
  const [messageValue, setMessageValue] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useUser();
  const confirmDelete = useConfirmDelete();
  const {
    isLoading,
    error: groupError,
    data: group,
    setData: setGroup,
  } = useProtectedResource(`/members-only/groups/${id}`, {
    name: '',
    owner: { id: '', fullName: '' },
    messages: [],
    requests: [],
  });

  const postMessage = async () => {
    if (!messageValue) {
      toast('Please type the message!');
      return;
    }
    const response = await postWithCredentials(
      `/members-only/groups/${id}/messages`,
      {
        text: messageValue,
      },
    );
    const updatedMessages = await response.json();
    response.ok
      ? setGroup({ ...group, messages: updatedMessages })
      : setError(updatedMessages.message);
    setMessageValue('');
  };

  const acceptRequest = async (requestId) => {
    const response = await postWithCredentials(
      `/members-only/groups/${id}/requests/${requestId}/accept`,
    );
    const updatedRequests = await response.json();
    response.ok
      ? setGroup({ ...group, requests: updatedRequests })
      : setError(updatedRequests.message);
  };

  const rejectRequest = async (requestId) => {
    const confirmed = await confirmDelete('Reject this join request?');
    if (!confirmed) {
      return;
    }
    const response = await postWithCredentials(
      `/members-only/groups/${id}/requests/${requestId}/reject`,
    );
    const updatedRequests = await response.json();
    response.ok
      ? setGroup({ ...group, requests: updatedRequests })
      : setError(updatedRequests.message);
  };

  useEffect(() => {
    if (groupError || error) {
      toast(groupError || error);
      navigate('/members-only');
    }
  }, [groupError, navigate, error]);

  return (
    <div className="members-only members-group-page">
      <div className="members-group-card">
        <Link className="members-back" to="/members-only">
          Back to groups
        </Link>
        {isLoading ? (
          <p className="members-status">Loading group...</p>
        ) : (
          <>
            <header className="members-group-header">
              <div>
                <p className="members-kicker">Group</p>
                <h2>{group?.name}</h2>
                <p className="members-owner">
                  Owned by {group?.owner?.fullName || 'Unknown'}
                </p>
              </div>
            </header>
            <MessagesList messages={group.messages} />
            <div className="new-message-form">
              <input
                type="text"
                placeholder="Type your message here..."
                value={messageValue}
                onChange={(e) => setMessageValue(e.target.value)}
              />
              <button type="button" onClick={postMessage}>
                Submit
              </button>
            </div>
            {group?.owner?.id === user.uid ? (
              <RequestsList
                requests={group.requests}
                onAccept={acceptRequest}
                onReject={rejectRequest}
              />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  useProtectedResource,
  postWithCredentials,
} from '../../../common/hooks/data';
import { useConfirmDelete } from '../../../common/components/ConfirmDelete';

export const GroupsListItem = ({ group }) => {
  const [hasRequest, setHasRequest] = useState(false);
  const confirmDelete = useConfirmDelete();
  const { isLoading, data: requests } = useProtectedResource(
    `/members-only/groups/${group._id}/requests`,
    [],
  );

  const requestToJoin = async () => {
    if (hasRequest) {
      toast('Request already sent');
      return;
    }
    await postWithCredentials(`/members-only/groups/${group._id}/requests`);
    toast('Your request has been submitted');
    setHasRequest(true);
  };

  const cancelRequest = async () => {
    const confirmed = await confirmDelete('Cancel this join request?');
    if (!confirmed) {
      return;
    }
    await postWithCredentials(`/members-only/cancel/request`, {
      groupId: group._id,
    });
    toast('Your request has been canceled');
    setHasRequest(false);
  };

  useEffect(() => {
    const requestsGroupIds = requests?.map((request) => request.groupId);
    setHasRequest(requestsGroupIds?.includes(group._id));
  }, [group._id, requests]);

  return (
    <article className="members-group-row">
      {isLoading ? (
        <p className="members-status">Loading...</p>
      ) : (
        <>
          <div>
            <h3>{group.name || 'Untitled group'}</h3>
            <p className="members-group-meta">
              Owned by {group.owner?.fullName || 'Unknown'} ·{' '}
              {group.members?.length ?? 0}{' '}
              {group.members?.length === 1 ? 'member' : 'members'}
            </p>
          </div>
          <button
            type="button"
            className={hasRequest ? 'members-pending' : 'members-join'}
            onClick={requestToJoin}
            onDoubleClick={cancelRequest}
          >
            {hasRequest ? 'Request Pending' : 'Ask to Join'}
          </button>
        </>
      )}
    </article>
  );
};

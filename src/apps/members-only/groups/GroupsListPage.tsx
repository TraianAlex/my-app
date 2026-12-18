import React, { Suspense, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../members-only.scss';
import { useUser } from '../../../common/auth';
import { useProtectedResource } from '../../../common/hooks/data';
import { GroupsList } from './GroupsList';
import { GroupsListItem } from './GroupsListItem';
import { MyGroupsListItem } from './MyGroupsListItem';
import { useGroups } from './useGroups';
import { CreateGroupModal } from './CreateGroupModal';

export const GroupsListPage = () => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();
  const { isLoading: isLoadingAllGroups, groups: allGroups } = useGroups();
  const {
    error,
    isLoading: isLoadingUserGroups,
    data: userGroups,
  } = useProtectedResource(`/members-only/users/${user?.uid}/groups`, []);
  const isLoading = isLoadingAllGroups || isLoadingUserGroups;
  const safeUserGroups = Array.isArray(userGroups) ? userGroups : [];
  const safeAllGroups = Array.isArray(allGroups) ? allGroups : [];

  const notUserGroups = safeAllGroups.filter((group) =>
    safeUserGroups.every((userGroup) => userGroup._id !== group._id),
  );

  useEffect(() => {
    if (error) {
      toast(error);
      navigate('/sign-in');
    }
  }, [error, navigate]);

  return (
    <div className="members-only members-home">
      <div className="members-columns">
        <GroupsList
          groupName="My Groups"
          kicker="Joined"
          isLoading={isLoading}
          groups={safeUserGroups}
          ListItemComponent={MyGroupsListItem}
        />
        <GroupsList
          groupName="Other Groups"
          kicker="Discover"
          isLoading={isLoading}
          groups={notUserGroups}
          ListItemComponent={GroupsListItem}
        />
      </div>
      <div className="members-create-wrap">
        <button
          type="button"
          className="members-create"
          onClick={() => setIsCreateOpen(true)}
        >
          Create New Group
        </button>
      </div>
      {isCreateOpen && (
        <Suspense fallback={'Loading...'}>
          <CreateGroupModal
            isOpen={isCreateOpen}
            onClose={() => setIsCreateOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
};

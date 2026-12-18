import { useState, useEffect } from 'react';

import { secret } from '../../../env';

export const useGroups = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [groups, setGroups] = useState([]);

  const loadGroups = async () => {
    const response = await fetch(
      `${secret('REACT_APP_API')}/members-only/groups`,
    );
    const groupsRes = await response.json();
    setGroups(groupsRes);
    setIsLoading(false);
  };

  useEffect(() => {
    loadGroups();
  }, []);

  return { isLoading, groups };
};

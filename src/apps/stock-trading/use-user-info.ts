import { useState, useEffect, useCallback } from 'react';
import firebase from '../../common/firebase/firebase';
import { StockUserInfo } from '../../common/types';

import { secret } from '../../env';

export const useUserInfo = () => {
  const [userInfo, setUserInfo] = useState<StockUserInfo | null>(null);
  const [error, setError] = useState('');

  const loadUserInfo = useCallback(async () => {
    const user = firebase.auth().currentUser;
    if (!user) {
      setUserInfo(null);
      return;
    }

    const response = await fetch(
      `${secret('REACT_APP_API')}/stock-trading/user-info`,
      {
        headers: {
          AuthToken: await user.getIdToken(),
        },
      },
    );
    const body = await response.json();
    if (response.ok) {
      setUserInfo(body);
      setError('');
    } else {
      setError(body.message || 'Could not load portfolio');
    }
  }, []);

  useEffect(() => {
    loadUserInfo();
  }, [loadUserInfo]);

  return [userInfo, setUserInfo, loadUserInfo, error] as const;
};

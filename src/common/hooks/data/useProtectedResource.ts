import { useState, useEffect, useCallback } from 'react';
import firebase from '../../firebase/firebase';

import { secret } from '../../../env';

export const useProtectedResource = <T,>(url: string, defaultValue: T) => {
  const [data, setData] = useState<T>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadResource = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const user = firebase.auth().currentUser;
      if (!user) {
        setData(defaultValue);
        return;
      }

      const response = await fetch(`${secret('REACT_APP_API')}${url}`, {
        headers: {
          AuthToken: await user.getIdToken(),
        },
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json')
        ? await response.json()
        : { message: await response.text() };

      if (response.ok) {
        setData(payload);
      } else {
        setData(defaultValue);
        setError(payload.message || 'Request failed');
      }
    } catch (err) {
      setData(defaultValue);
      setError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  useEffect(() => {
    loadResource();
  }, [loadResource]);

  return { error, isLoading, data, setData };
};

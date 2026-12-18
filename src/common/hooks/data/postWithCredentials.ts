import firebase from '../../firebase/firebase';

import { secret } from '../../../env';

export const postWithCredentials = async (url: string, bodyData?: unknown) => {
  const user = firebase.auth().currentUser;

  if (!user) {
    console.log('Error: trying to make an authed requests while not logged in');
    return;
  }

  const response = await fetch(
    `${secret('REACT_APP_API')}${url}`,
    {
      method: 'post',
      body: JSON.stringify(bodyData),
      headers: {
        AuthToken: await user.getIdToken(),
        'Content-Type': 'application/json',
      },
    },
  );

  return response;
};

import firebase from '../../firebase/firebase';

import { secret } from '../../../env';

export const uploadFile = async (
  url: string,
  formData: FormData,
): Promise<Response | undefined> => {
  const user = firebase.auth().currentUser;

  if (!user) {
    console.log('Error: trying to make an authed request while not logged in');
    return;
  }

  const response = await fetch(`${secret('REACT_APP_API')}${url}`, {
    method: 'post',
    body: formData,
    headers: { AuthToken: await user.getIdToken() },
  });

  return response;
};

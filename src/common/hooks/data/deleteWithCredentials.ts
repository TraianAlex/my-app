import firebase from '../../firebase/firebase';

export const deleteWithCredentials = async (url: string) => {
  const user = firebase.auth().currentUser;

  if (!user) {
    console.log('Error: trying to make an authed request while not logged in');
    return;
  }

  return fetch(`${process.env.REACT_APP_API}${url}`, {
    method: 'DELETE',
    headers: {
      AuthToken: await user.getIdToken(),
    },
  });
};

import firebase from 'firebase/app';
import 'firebase/analytics';
import 'firebase/auth';

// const firebaseConfig = {
//   apiKey: 'AIzaSyAkkGarawwPKDQ-tdc4zn-cYYcwmSz7LIs',
//   authDomain: 'photo-sharing-9b2e3.firebaseapp.com',
//   projectId: 'photo-sharing-9b2e3',
//   storageBucket: 'photo-sharing-9b2e3.appspot.com',
//   messagingSenderId: '973097346283',
//   appId: '1:973097346283:web:228454900660ded6758aae',
//   measurementId: 'G-T91T2PPR9C',
// };

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: 'members-only-e6ff7',
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: '817476358989',
  appId: '1:817476358989:web:c4b064208a711870205d04',
  measurementId: 'G-6DZQCQ5LGC',
};

// if (!firebase.apps.length) {
//   firebase.initializeApp(firebaseConfig);
// } else {
//   firebase.app();
// }

// export default firebase.initializeApp(firebaseConfig, 'photo-sharing');
export default firebase.initializeApp(firebaseConfig);
//export default firebase;
firebase.analytics.isSupported();

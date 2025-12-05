import { initializeApp } from 'firebase/app';
import { getAuth  } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyAaCk1JO387TDDkQOHl_GlYSC08k2ziRRw',
  authDomain: 'sakhi-3d36e.firebaseapp.com',
  projectId: 'sakhi-3d36e',
  storageBucket: 'sakhi-3d36e.appspot.com',
  messagingSenderId: '616249087585',
  appId: '1:616249087585:android:f83ca0b4fcafff49a93c20',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;



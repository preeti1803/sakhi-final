import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

const firebaseApp = admin.initializeApp({
  credential: admin.credential.cert({
    type: 'service_account',
    project_id: "sakhi-3d36e",
    private_key: "AIzaSyCHpwwqI_Ef6ATBLjvjEVhZyGIJMXV9wnQ",
  } as admin.ServiceAccount),
});

export const auth = firebaseApp.auth();

import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCv-fcjVVRWiqP-Y17wxiSpqzSxYyAORtU",
  authDomain: "jhondoe080923.firebaseapp.com",
  projectId: "jhondoe080923",
  storageBucket: "jhondoe080923.appspot.com",
  messagingSenderId: "593460255072",
  appId: "1:593460255072:web:3635b6fb16cf2fc61be605",
};

const app: FirebaseApp = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);
export const db: Firestore = getFirestore(app);

export default app;

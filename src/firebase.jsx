import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { firebaseConfig } from "./config";
import { getAuth } from "firebase/auth";

const app = import.meta.env.SSR ? null : initializeApp(firebaseConfig);
const analytics = app ? getAnalytics(app) : null;
const db = app ? getFirestore(app) : null;
const auth = app ? getAuth(app) : null;

export { analytics, db, auth };

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBze1o_t0kcL9Krgm_gXUsLJwGo2qMG7VI",
  authDomain: "vendora-marketplace-ff998.firebaseapp.com",
  projectId: "vendora-marketplace-ff998",
  storageBucket: "vendora-marketplace-ff998.firebasestorage.app",
  messagingSenderId: "579627202887",
  appId: "1:579627202887:web:8b2f53372f02bc3b4db462",
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
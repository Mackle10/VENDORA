import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './firebase'
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'

export async function registerUser({
  fullName,
  email,
  password,
  role = 'customer',
  sellerType = null,
}) {
  try {
    // Create Firebase authentication account
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    const user = userCredential.user

    // Set user's display name
    await updateProfile(user, {
      displayName: fullName,
    })

    // Create user profile in Firestore
    const userProfile = {
      uid: user.uid,
      fullName,
      email,
      role,
      sellerType,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }

    await setDoc(doc(db, 'users', user.uid), userProfile)

    return {
      success: true,
      user,
      profile: userProfile,
    }
  } catch (error) {
    console.error('Registration error:', error)

    throw error
  }
}
export async function loginWithGoogle() {    
  const provider = new GoogleAuthProvider()

  const result = await signInWithPopup(auth, provider)
  const user = result.user

  const userRef = doc(db, 'users', user.uid)

  const userDoc = await getDoc(userRef)

  if (!userDoc.exists()) {
    await setDoc(userRef, {
      uid: user.uid,
      fullName: user.displayName,
      email: user.email,
      role: 'customer',
      sellerType: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  }

  return user
}
export async function loginUser(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    )

    return userCredential.user
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}
export async function logoutUser() {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Logout error:', error)
    throw error
  }
}
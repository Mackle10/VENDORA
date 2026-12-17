import {
  collection,
  getCountFromServer,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  addDoc,
  serverTimestamp,
  deleteDoc,
  doc,
  updateDoc,
  getDoc,
  setDoc,
} from 'firebase/firestore'

import { db } from './firebase'

// Get marketplace statistics
export async function getAdminStats() {
  const usersRef = collection(db, 'users')
  const productsRef = collection(db, 'products')

  const [
    usersSnapshot,
    sellersSnapshot,
    productsSnapshot,
    activeProductsSnapshot,
  ] = await Promise.all([
    getCountFromServer(usersRef),

    getCountFromServer(
      query(usersRef, where('role', '==', 'seller'))
    ),

    getCountFromServer(productsRef),

    getCountFromServer(
      query(productsRef, where('status', '==', 'active'))
    ),
  ])

  return {
    totalUsers: usersSnapshot.data().count,
    totalSellers: sellersSnapshot.data().count,
    totalProducts: productsSnapshot.data().count,
    activeListings: activeProductsSnapshot.data().count,
  }
}

// Get recently registered users
export async function getRecentUsers() {
  const usersRef = collection(db, 'users')

  const recentUsersQuery = query(
    usersRef,
    orderBy('createdAt', 'desc'),
    limit(5)
  )

  const snapshot = await getDocs(recentUsersQuery)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Get recently listed products
export async function getRecentProducts() {
  const productsRef = collection(db, 'products')

  const recentProductsQuery = query(
    productsRef,
    orderBy('createdAt', 'desc'),
    limit(5)
  )

  const snapshot = await getDocs(recentProductsQuery)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// Get all registered users
export async function getAllUsers() {
  const usersRef = collection(db, 'users')

  const snapshot = await getDocs(usersRef)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}
// Get all registered sellers
export async function getAllSellers() {
  const sellersRef = collection(
    db,
    'users'
  )

  const sellersQuery = query(
    sellersRef,
    where('role', '==', 'seller')
  )

  const snapshot = await getDocs(sellersQuery)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}
export async function getAllProducts() {
  const productsRef = collection(db, 'products')
  const snapshot = await getDocs(productsRef)

  return snapshot.docs.map((productDoc) => ({
    id: productDoc.id,
    ...productDoc.data(),
  }))
}
export async function getAllCategories() {
  const categoriesRef = collection(db, 'categories')
  const snapshot = await getDocs(categoriesRef)

  return snapshot.docs.map((categoryDoc) => ({
    id: categoryDoc.id,
    ...categoryDoc.data(),
  }))
}
export async function createCategory(categoryData) {
  const categoriesRef = collection(db, 'categories')

  const newCategory = await addDoc(categoriesRef, {
    name: categoryData.name,
    description: categoryData.description || '',
    image: categoryData.image || '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return newCategory.id
}
export async function updateCategory(categoryId, categoryData) {
  const categoryRef = doc(db, 'categories', categoryId)

  await updateDoc(categoryRef, {
    name: categoryData.name,
    description: categoryData.description || '',
    image: categoryData.image || '',
    updatedAt: serverTimestamp(),
  })
}

export async function deleteCategory(categoryId) {
  const categoryRef = doc(db, 'categories', categoryId)

  await deleteDoc(categoryRef)
}
// MARKETPLACE SETTINGS

export async function getMarketplaceSettings() {
  const settingsRef = doc(db, 'settings', 'marketplace')
  const settingsSnap = await getDoc(settingsRef)

  if (settingsSnap.exists()) {
    return settingsSnap.data()
  }

  return null
}

export async function updateMarketplaceSettings(settingsData) {
  const settingsRef = doc(db, 'settings', 'marketplace')

  await setDoc(
    settingsRef,
    {
      ...settingsData,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}
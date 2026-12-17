import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'

import { auth, db } from './firebase'

// Firestore products collection
const productsCollection = collection(db, 'products')

// CREATE PRODUCT
export const createProduct = async (productData) => {
  const currentUser = auth.currentUser

  if (!currentUser) {
    throw new Error('You must be logged in to list a product.')
  }

  const product = {
    ...productData,
    sellerId: currentUser.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: 'active',
  }

  const docRef = await addDoc(productsCollection, product)

  return docRef.id
}

// GET ALL PRODUCTS
// GET ALL ACTIVE MARKETPLACE PRODUCTS
export const getAllProducts = async () => {
  const q = query(
    productsCollection,
    where('status', '==', 'active')
  )

  const snapshot = await getDocs(q)

  return snapshot.docs
    .map((document) => ({
      id: document.id,
      ...document.data(),
    }))
    .sort((a, b) => {
      const dateA = a.createdAt?.toMillis?.() || 0
      const dateB = b.createdAt?.toMillis?.() || 0

      return dateB - dateA
    })
}

// GET A SINGLE PRODUCT
export const getProductById = async (productId) => {
  const productRef = doc(db, 'products', productId)
  const snapshot = await getDoc(productRef)

  if (!snapshot.exists()) {
    return null
  }

  return {
    id: snapshot.id,
    ...snapshot.data(),
  }
}

// GET PRODUCTS BY SELLER
export const getProductsBySeller = async (sellerId) => {
  const q = query(
    productsCollection,
    where('sellerId', '==', sellerId)
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }))
}

// UPDATE PRODUCT
export const updateProduct = async (productId, updatedData) => {
  const productRef = doc(db, 'products', productId)

  await updateDoc(productRef, {
    ...updatedData,
    updatedAt: serverTimestamp(),
  })
}

// UPDATE PRODUCT STATUS
export const updateProductStatus = async (productId, status) => {
  const allowedStatuses = ['active', 'paused', 'sold', 'draft']

  if (!allowedStatuses.includes(status)) {
    throw new Error('Invalid product status.')
  }

  const productRef = doc(db, 'products', productId)

  await updateDoc(productRef, {
    status,
    updatedAt: serverTimestamp(),
  })
}

// DELETE PRODUCT
export const deleteProduct = async (productId) => {
  const productRef = doc(db, 'products', productId)

  await deleteDoc(productRef)
}
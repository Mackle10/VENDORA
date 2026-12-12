import { createContext, useContext, useState } from 'react'

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem('vendora_wishlist')
    return savedWishlist ? JSON.parse(savedWishlist) : []
  })

  const addToWishlist = (product) => {
    setWishlist((previous) => {
      if (previous.some((item) => item.id === product.id)) {
        return previous
      }

      const updatedWishlist = [...previous, product]

      localStorage.setItem(
        'vendora_wishlist',
        JSON.stringify(updatedWishlist)
      )

      return updatedWishlist
    })
  }

  const removeFromWishlist = (productId) => {
    setWishlist((previous) => {
      const updatedWishlist = previous.filter(
        (item) => item.id !== productId
      )

      localStorage.setItem(
        'vendora_wishlist',
        JSON.stringify(updatedWishlist)
      )

      return updatedWishlist
    })
  }

  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId)
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  return useContext(WishlistContext)
}
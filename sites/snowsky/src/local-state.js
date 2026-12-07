import { computed, ref, watch } from 'vue'
import { products } from './products.js'

const storageKey = 'snowsky:shop:v1'
const byId = new Map(products.map(product => [product.id, product]))

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    const favorites = Array.isArray(saved?.favorites) ? saved.favorites : []
    const cart = Array.isArray(saved?.cart) ? saved.cart : []

    return {
      favorites: [...new Set(favorites.filter(id => byId.has(id)))],
      cart: cart.filter(item => byId.get(item?.id)?.sizes.includes(item.size)
        && Number.isSafeInteger(item.quantity) && item.quantity > 0),
    }
  } catch {
    return { favorites: [], cart: [] }
  }
}

export function useShop() {
  const saved = readState()
  const favorites = ref(saved.favorites)
  const cart = ref(saved.cart)
  const favoriteProducts = computed(() => products.filter(product => favorites.value.includes(product.id)))
  const cartItems = computed(() => cart.value.map(item => ({ ...item, product: byId.get(item.id) })))
  const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
  const cartTotal = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity * item.product.price, 0))

  watch([favorites, cart], () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ favorites: favorites.value, cart: cart.value }))
    } catch {
      // The current page stays usable when browser storage is unavailable.
    }
  }, { deep: true, flush: 'sync' })

  function toggleFavorite(id) {
    favorites.value = favorites.value.includes(id)
      ? favorites.value.filter(favorite => favorite !== id)
      : [...favorites.value, id]
  }

  function changeQuantity(id, size, delta) {
    const item = cart.value.find(entry => entry.id === id && entry.size === size)
    if (!item) {
      if (delta > 0) cart.value.push({ id, size, quantity: delta })
      return
    }

    const quantity = item.quantity + delta
    if (quantity > 0) item.quantity = quantity
    else cart.value = cart.value.filter(entry => entry !== item)
  }

  return { favorites, favoriteProducts, cartItems, cartCount, cartTotal, toggleFavorite, changeQuantity }
}

<script setup>
import { computed, nextTick, ref } from 'vue'
import Icon from './Icon.vue'
import ProductCard from './ProductCard.vue'
import ShopInfo from './ShopInfo.vue'
import { categories, formatPrice, products } from './products.js'
import { useShop } from './local-state.js'

defineProps({ isCatalog: Boolean })

const catalogUrl = '/catalog/'
const photoSource = 'https://unsplash.com/photos/a-man-riding-skis-down-a-snow-covered-slope-hzVvDUewbFg'
const initialCategory = new URLSearchParams(location.search).get('category')
const category = ref(categories.some(item => item.id === initialCategory) ? initialCategory : '')
const query = ref('')
const sort = ref('default')
const featured = products.slice(0, 4)
const { favorites, favoriteProducts, cartItems, cartCount, cartTotal, toggleFavorite, changeQuantity } = useShop()

const filteredProducts = computed(() => {
  const search = query.value.trim().toLocaleLowerCase('ru')
  const result = products.filter(product => {
    const matchesCategory = !category.value || product.category === category.value
    const searchableText = `Rossignol ${product.name} ${product.type} ${product.specs}`.toLocaleLowerCase('ru')
    return matchesCategory && searchableText.includes(search)
  })

  if (sort.value === 'low') result.sort((first, second) => first.price - second.price)
  if (sort.value === 'high') result.sort((first, second) => second.price - first.price)
  return result
})

const resultLabel = computed(() => {
  const count = filteredProducts.value.length
  const label = new Intl.PluralRules('ru').select(count)
  return `${count} ${{ one: 'товар', few: 'товара', many: 'товаров' }[label]}`
})

function setCategory(id) {
  category.value = id
  const url = new URL(location.href)
  if (id) url.searchParams.set('category', id)
  else url.searchParams.delete('category')
  history.replaceState(null, '', url)
}

const dialog = ref(null)
const panel = ref('')
const selectedProduct = ref(null)
const selectedSize = ref('')
const message = ref('')
const checkoutNotice = ref(false)

async function openPanel(name, product = null) {
  panel.value = name
  selectedProduct.value = product
  selectedSize.value = product?.sizes.length === 1 ? product.sizes[0] : ''
  checkoutNotice.value = false
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
  dialog.value.querySelector('.dialog-close').focus()
}

function addToCart() {
  changeQuantity(selectedProduct.value.id, selectedSize.value, 1)
  message.value = `${selectedProduct.value.name} добавлен в корзину`
  openPanel('cart')
}
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="/" aria-label="SnowSky, главная">
        <span class="brand-icon"><Icon name="mountain" /></span>
        <span>snow<span class="brand-accent">sky</span><span class="brand-period">.</span></span>
      </a>

      <nav class="site-nav" aria-label="Основная навигация">
        <a href="/" :aria-current="!isCatalog ? 'page' : undefined">Главная</a>
        <a :href="catalogUrl" :aria-current="isCatalog ? 'page' : undefined">Каталог</a>
        <a href="#delivery">Доставка</a>
        <a href="#contacts">Контакты</a>
      </nav>

      <div class="header-actions">
        <button class="icon-button" type="button" aria-label="Избранное" @click="openPanel('favorites')">
          <Icon name="heart" />
          <span v-if="favorites.length" class="indicator">{{ favorites.length }}</span>
        </button>
        <button class="icon-button" type="button" :aria-label="`Корзина, товаров: ${cartCount}`" @click="openPanel('cart')">
          <Icon name="bag" />
          <span v-if="cartCount" class="indicator">{{ cartCount }}</span>
        </button>
      </div>
    </div>
  </header>

  <main v-if="!isCatalog" id="main" class="shell home">
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-content">
        <p class="eyebrow"><Icon name="mountain" /> Экипировка для гор</p>
        <h1 id="home-title">Увидимся<br>на <span>склоне.</span></h1>
        <p class="hero-description">Лыжи, сноуборды и всё, что пригодится от первого подъёмника до последнего спуска.</p>
        <a class="button button-primary hero-button" :href="catalogUrl">Смотреть каталог <Icon name="arrow" /></a>
      </div>
      <figure class="hero-image">
        <img src="/img/hero.webp" alt="Лыжник спускается по свежему снегу в австрийских Альпах" width="1600" height="1067" fetchpriority="high">
        <figcaption><a :href="photoSource" target="_blank" rel="noopener">Цюрс, Австрия <Icon name="diagonal" /></a></figcaption>
      </figure>
    </section>

    <section class="home-section" aria-labelledby="categories-title">
      <div class="section-heading">
        <h2 id="categories-title">Что ищете?</h2>
        <a class="text-link" :href="catalogUrl">Весь каталог <Icon name="arrow" /></a>
      </div>
      <div class="category-grid">
        <a v-for="item in categories" :key="item.id" class="category-card" :href="`${catalogUrl}?category=${item.id}`">
          <img :src="`/img/${item.image}.webp`" alt="" width="640" height="640">
          <span>{{ item.name }} <Icon name="diagonal" /></span>
        </a>
      </div>
    </section>

    <section class="home-section" aria-labelledby="featured-title">
      <div class="section-heading">
        <h2 id="featured-title">Подборка для склона</h2>
      </div>
      <div class="product-grid">
        <ProductCard v-for="product in featured" :key="product.id" :product="product" :favorite="favorites.includes(product.id)" @open="openPanel('product', product)" @favorite="toggleFavorite(product.id)" />
      </div>
    </section>
  </main>

  <main v-else id="main" class="shell catalog">
    <nav class="breadcrumbs" aria-label="Хлебные крошки">
      <a href="/">Главная</a><Icon name="chevron" /><span aria-current="page">Каталог</span>
    </nav>
    <div class="catalog-heading">
      <h1>Каталог</h1>
      <p>Горные лыжи, сноуборды и экипировка для катания.</p>
    </div>
    <div class="filters" role="group" aria-label="Категории товаров">
      <button type="button" :aria-pressed="!category" @click="setCategory('')">Все товары</button>
      <button v-for="item in categories" :key="item.id" type="button" :aria-pressed="category === item.id" @click="setCategory(item.id)">{{ item.name }}</button>
    </div>
    <div class="catalog-toolbar">
      <p class="result-count" aria-live="polite">{{ resultLabel }}</p>
      <label class="catalog-search">
        <Icon name="search" />
        <input v-model="query" type="search" placeholder="Поиск по каталогу" aria-label="Поиск по каталогу">
      </label>
      <label class="catalog-sort">
        <span class="sr-only">Сортировка</span>
        <select v-model="sort">
          <option value="default">По умолчанию</option>
          <option value="low">Сначала дешевле</option>
          <option value="high">Сначала дороже</option>
        </select>
      </label>
    </div>
    <div v-if="filteredProducts.length" class="product-grid">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" :favorite="favorites.includes(product.id)" @open="openPanel('product', product)" @favorite="toggleFavorite(product.id)" />
    </div>
    <div v-else class="empty-state">
      <h2>Товары не найдены</h2>
      <p>Попробуйте другой запрос или выберите другую категорию.</p>
      <button type="button" class="button button-secondary" @click="query = ''; setCategory('')">Сбросить фильтры</button>
    </div>
  </main>

  <ShopInfo :photo-source="photoSource" />

  <dialog ref="dialog" class="shop-dialog" aria-labelledby="dialog-title" @click.self="dialog.close()">
    <div class="dialog-body">
      <button type="button" class="icon-button dialog-close" aria-label="Закрыть" @click="dialog.close()"><Icon name="close" /></button>
      <template v-if="panel === 'product' && selectedProduct">
        <div class="dialog-product">
          <img :src="`/img/${selectedProduct.image}.webp`" :alt="`Rossignol ${selectedProduct.name}`" width="640" height="640">
          <div>
            <p class="product-type">{{ selectedProduct.type }} · Rossignol</p>
            <h2 id="dialog-title">{{ selectedProduct.name }}</h2>
            <p>{{ selectedProduct.description }}</p>
            <a class="text-link product-source" :href="selectedProduct.source" target="_blank" rel="noopener">На сайте Rossignol <Icon name="diagonal" /></a>
            <form class="size-form" @submit.prevent="addToCart">
              <label>
                Размер
                <select v-model="selectedSize" required>
                  <option disabled value="">Выберите размер</option>
                  <option v-for="size in selectedProduct.sizes" :key="size">{{ size }}</option>
                </select>
              </label>
              <strong>{{ formatPrice(selectedProduct.price) }}</strong>
              <button type="submit" class="button button-primary">В корзину <Icon name="bag" /></button>
            </form>
          </div>
        </div>
      </template>

      <template v-else-if="panel === 'favorites'">
        <h2 id="dialog-title">Избранное</h2>
        <p v-if="!favoriteProducts.length">Нажмите на сердечко в карточке товара, чтобы сохранить его здесь.</p>
        <ul v-else class="dialog-list">
          <li v-for="product in favoriteProducts" :key="product.id">
            <img :src="`/img/${product.image}.webp`" alt="" width="640" height="640">
            <button type="button" class="list-product" @click="openPanel('product', product)">{{ product.name }} <small>{{ formatPrice(product.price) }}</small></button>
            <button type="button" class="icon-button favorite-button" :aria-label="`Убрать ${product.name} из избранного`" aria-pressed="true" @click="toggleFavorite(product.id)"><Icon name="heart" /></button>
          </li>
        </ul>
      </template>

      <template v-else-if="panel === 'cart'">
        <h2 id="dialog-title">Корзина</h2>
        <p v-if="!cartItems.length">В корзине пока пусто.</p>
        <template v-else>
          <ul class="dialog-list">
            <li v-for="item in cartItems" :key="`${item.id}:${item.size}`">
              <img :src="`/img/${item.product.image}.webp`" alt="" width="640" height="640">
              <div class="cart-item-name"><strong>{{ item.product.name }}</strong><small>{{ item.size }} · {{ formatPrice(item.product.price) }}</small></div>
              <div class="quantity">
                <button type="button" class="icon-button" :aria-label="`Уменьшить количество ${item.product.name}, ${item.size}`" @click="changeQuantity(item.id, item.size, -1)"><Icon name="minus" /></button>
                <span>{{ item.quantity }}</span>
                <button type="button" class="icon-button" :aria-label="`Увеличить количество ${item.product.name}, ${item.size}`" @click="changeQuantity(item.id, item.size, 1)"><Icon name="plus" /></button>
              </div>
            </li>
          </ul>
          <p class="cart-total">Итого <strong>{{ formatPrice(cartTotal) }}</strong></p>
        </template>
        <div class="cart-actions">
          <button v-if="cartItems.length" type="button" class="button button-primary" @click="checkoutNotice = true">Оформить заказ <Icon name="arrow" /></button>
          <button type="button" class="button button-secondary" @click="dialog.close()">Продолжить покупки</button>
        </div>
        <div role="status">
          <p v-if="checkoutNotice && cartItems.length" class="checkout-notice">Продажи временно прекращены. Оформление заказа сейчас недоступно.</p>
        </div>
      </template>
    </div>
  </dialog>
  <p class="sr-only" role="status">{{ message }}</p>
</template>

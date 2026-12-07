<script setup>
import Icon from './Icon.vue'
import { formatPrice } from './products.js'

defineProps({
  product: { type: Object, required: true },
  favorite: { type: Boolean, required: true },
})
defineEmits(['open', 'favorite'])
</script>

<template>
  <article class="product">
    <div class="product-media">
      <button class="product-photo" type="button" :aria-label="`Подробнее о ${product.name}`" @click="$emit('open')">
        <img :src="`/img/${product.image}.webp`" :alt="`Rossignol ${product.name}`" width="640" height="640">
      </button>
      <button class="icon-button favorite-button" type="button" :aria-label="`Избранное: ${product.name}`" :aria-pressed="favorite" @click="$emit('favorite')">
        <Icon name="heart" />
      </button>
    </div>
    <div class="product-info">
      <p class="product-type">{{ product.type }} <span>·</span> Rossignol</p>
      <h3><button type="button" @click="$emit('open')">{{ product.name }}</button></h3>
      <p class="product-specs">{{ product.specs }}</p>
      <div class="product-bottom">
        <strong>{{ formatPrice(product.price) }}</strong>
        <button class="icon-button product-add" type="button" :aria-label="`Выбрать размер и добавить ${product.name}`" @click="$emit('open')">
          <Icon name="plus" />
        </button>
      </div>
    </div>
  </article>
</template>

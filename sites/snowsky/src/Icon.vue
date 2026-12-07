<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="name === 'mountain'">
      <path d="M2 19 9 7l4 7 3-5 6 10H2Z"/>
      <path d="m6.3 11.6 2.7 2 2.1-1.6"/>
    </g>
    <path v-else-if="name === 'heart'" d="M20.5 5.5a4.9 4.9 0 0 0-7 0L12 7l-1.5-1.5a4.95 4.95 0 0 0-7 7L12 21l8.5-8.5a4.95 4.95 0 0 0 0-7Z"/>
    <g v-else-if="name === 'bag'">
      <path d="M5 8h14l1.5 13h-17L5 8Z"/>
      <path d="M9 10V6a3 3 0 0 1 6 0v4"/>
    </g>
    <path v-else-if="name === 'arrow'" d="M4 12h15m-6-6 6 6-6 6"/>
    <path v-else-if="name === 'diagonal'" d="M6 18 18 6M8 6h10v10"/>
    <path v-else-if="name === 'plus'" d="M5 12h14m-7-7v14"/>
    <path v-else-if="name === 'minus'" d="M5 12h14"/>
    <path v-else-if="name === 'close'" d="m6 6 12 12M18 6 6 18"/>
    <path v-else-if="name === 'chevron'" d="m9 6 6 6-6 6"/>
    <g v-else-if="name === 'search'">
      <circle cx="10.5" cy="10.5" r="6.5"/>
      <path d="m16 16 4 4"/>
    </g>
    <g v-else-if="name === 'truck'">
      <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/>
      <circle cx="6" cy="18" r="2" fill="var(--ice)"/>
      <circle cx="18" cy="18" r="2" fill="var(--ice)"/>
    </g>
    <path v-else-if="name === 'box'" d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10M7.5 5l9 4"/>
    <g v-else-if="name === 'pin'">
      <path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/>
      <circle cx="12" cy="10" r="2.5"/>
    </g>
  </svg>
</template>

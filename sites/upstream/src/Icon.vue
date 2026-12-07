<script setup>
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-if="name === 'arrow'" d="M4 12h15m-6-6 6 6-6 6"/>
    <path v-else-if="name === 'external'" d="M6 18 18 6M8 6h10v10"/>
    <path v-else-if="name === 'pulse'" d="M2 13h5l3-7 4 12 3-6h5"/>
    <path v-else-if="name === 'bell'" d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 8H4c0-2 2-3 2-8m4 11a2 2 0 0 0 4 0"/>
    <path v-else-if="name === 'clock'" d="M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
    <path v-else-if="name === 'refresh'" d="M20 5v5h-5m5 0a8 8 0 0 0-13-5M4 19v-5h5m-5 0a8 8 0 0 0 13 5"/>
    <path v-else-if="name === 'chevron'" d="m6 9 6 6 6-6"/>
    <path v-else-if="name === 'check'" d="m5 12 4 4L19 6"/>
  </svg>
</template>

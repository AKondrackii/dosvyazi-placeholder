<script setup>
import { levelLabels } from './providers.js'

defineProps({ level: { type: String, required: true } })
</script>

<template>
  <span class="status-label" :data-level="level"><i aria-hidden="true"></i>{{ levelLabels[level] }}</span>
</template>

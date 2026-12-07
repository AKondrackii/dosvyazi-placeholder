<script setup>
defineProps({ messages: { type: Array, required: true } })

const clock = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' })
</script>

<template>
  <div class="status-messages" aria-live="polite">
    <ul v-if="messages.length" class="change-list" aria-label="Последние изменения">
      <li v-for="notice in messages" :key="`${notice.at}:${notice.provider}`">
        <span>{{ notice.text }}</span>
        <time :datetime="new Date(notice.at).toISOString()">{{ clock.format(notice.at) }}</time>
      </li>
    </ul>
  </div>
</template>

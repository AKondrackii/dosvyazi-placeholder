import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { levelLabels, parseIncidents, parseSummary, providers } from './providers.js'

const storageKey = 'upstream:watchlist:v1'
const pollInterval = 120_000

function readWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(saved) ? providers.filter(provider => saved.includes(provider.id)).map(provider => provider.id) : []
  } catch {
    return []
  }
}

async function getFeed(provider, feed, signal) {
  const response = await fetch(`${provider.url}/api/v2/${feed}.json`, { signal, credentials: 'omit' })
  if (!response.ok) throw new Error(`Status API: ${response.status}`)
  return response.json()
}

export function useStatus(loadHistory) {
  const summaries = reactive(Object.fromEntries(providers.map(provider => [
    provider.id, { level: 'loading', lastLevel: null, components: [], stale: false },
  ])))
  const histories = reactive(Object.fromEntries(providers.map(provider => [
    provider.id, { incidents: [], failed: false },
  ])))
  const watched = ref(readWatchlist())
  const messages = ref([])
  const refreshing = ref(false)
  const lastChecked = ref(null)
  const supportsNotifications = window.isSecureContext && typeof window.Notification === 'function'
  const notificationPermission = ref(supportsNotifications ? Notification.permission : 'unsupported')
  const historyFailures = computed(() => providers.filter(provider => histories[provider.id].failed).length)
  const incidents = computed(() => Object.values(histories).flatMap(history => history.incidents)
    .sort((first, second) => second.timestamp - first.timestamp))
  let timer
  let controller
  let disposed = false

  const counts = computed(() => {
    const totals = { operational: 0, issues: 0, unknown: 0, loading: 0 }
    for (const summary of Object.values(summaries)) {
      if (summary.level === 'operational') totals.operational++
      else if (summary.level === 'unknown') totals.unknown++
      else if (summary.level === 'loading') totals.loading++
      else totals.issues++
    }
    return totals
  })

  function toggleWatch(id) {
    watched.value = watched.value.includes(id) ? watched.value.filter(item => item !== id) : [...watched.value, id]
    try {
      localStorage.setItem(storageKey, JSON.stringify(watched.value))
    } catch {
      // The current selection still works when storage is disabled.
    }
  }

  async function enableNotifications() {
    if (!supportsNotifications) return
    try {
      notificationPermission.value = await Notification.requestPermission()
    } catch {
      notificationPermission.value = 'unsupported'
    }
  }

  function reportChange(provider, level) {
    const text = `${provider.name}: ${levelLabels[level].toLocaleLowerCase('ru')}`
    messages.value = [{ text, at: Date.now(), provider: provider.id }, ...messages.value].slice(0, 4)
    if (!supportsNotifications || Notification.permission !== 'granted') return

    try {
      new Notification('Upstream', { body: text, tag: provider.id, icon: '/mark.svg' })
    } catch {
      // Some mobile browsers accept permission but require a service worker to display notifications.
    }
  }

  async function updateSummary(provider, signal) {
    const current = summaries[provider.id]
    try {
      const result = parseSummary(await getFeed(provider, 'summary', signal))
      if (disposed) return

      if (result.level === 'unknown') {
        Object.assign(current, result, { stale: false })
        return
      }
      if (current.lastLevel && current.lastLevel !== result.level && watched.value.includes(provider.id)) {
        reportChange(provider, result.level)
      }
      Object.assign(current, result, { lastLevel: result.level, stale: false })
    } catch {
      if (!disposed) Object.assign(current, { level: 'unknown', stale: current.lastLevel !== null })
    }
  }

  async function updateHistory(provider, signal) {
    const current = histories[provider.id]
    try {
      const incidents = parseIncidents(await getFeed(provider, 'incidents', signal), provider)
      if (!disposed) Object.assign(current, { incidents, failed: false })
    } catch {
      if (!disposed) Object.assign(current, { incidents: [], failed: true })
    }
  }

  async function refresh() {
    if (refreshing.value || disposed) return
    refreshing.value = true
    controller = new AbortController()
    const { signal } = controller
    const timeout = setTimeout(() => controller.abort(), 9000)

    try {
      await Promise.all(providers.map(provider => {
        const summary = updateSummary(provider, signal)
        return loadHistory ? Promise.all([summary, updateHistory(provider, signal)]) : summary
      }))
      if (!disposed) lastChecked.value = Date.now()
    } finally {
      clearTimeout(timeout)
      refreshing.value = false
    }
  }

  function refreshOnReturn() {
    if (document.visibilityState === 'visible' && Date.now() - (lastChecked.value ?? 0) >= pollInterval) refresh()
  }

  onMounted(() => {
    refresh()
    timer = setInterval(refresh, pollInterval)
    document.addEventListener('visibilitychange', refreshOnReturn)
  })
  onUnmounted(() => {
    disposed = true
    clearInterval(timer)
    controller?.abort()
    document.removeEventListener('visibilitychange', refreshOnReturn)
  })

  return { summaries, counts, incidents, historyFailures, watched, messages, refreshing, lastChecked, notificationPermission, refresh, toggleWatch, enableNotifications }
}

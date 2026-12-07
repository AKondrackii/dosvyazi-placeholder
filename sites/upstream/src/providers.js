export const providers = [
  { id: 'github', name: 'GitHub', initials: 'GH', category: 'Репозитории и CI', url: 'https://www.githubstatus.com' },
  { id: 'cloudflare', name: 'Cloudflare', initials: 'CF', category: 'CDN и сеть', url: 'https://www.cloudflarestatus.com' },
  { id: 'vercel', name: 'Vercel', initials: 'VE', category: 'Хостинг и деплой', url: 'https://www.vercel-status.com' },
  { id: 'openai', name: 'OpenAI', initials: 'AI', category: 'AI и API', url: 'https://status.openai.com' },
  { id: 'atlassian', name: 'Atlassian', initials: 'AT', category: 'Инструменты для команд', url: 'https://status.atlassian.com' },
  { id: 'digitalocean', name: 'DigitalOcean', initials: 'DO', category: 'Облачная инфраструктура', url: 'https://status.digitalocean.com' },
]

export const levelLabels = {
  loading: 'Загрузка',
  operational: 'Работает',
  degraded: 'Перебои',
  outage: 'Сбой',
  maintenance: 'Обслуживание',
  unknown: 'Нет данных',
}

const providerLevels = {
  none: 'operational',
  minor: 'degraded',
  major: 'outage',
  critical: 'outage',
  maintenance: 'maintenance',
}

const componentLevels = {
  operational: 'operational',
  degraded_performance: 'degraded',
  partial_outage: 'outage',
  major_outage: 'outage',
  under_maintenance: 'maintenance',
}

const incidentLabels = {
  investigating: 'Расследуется',
  identified: 'Причина найдена',
  monitoring: 'Наблюдение',
  resolved: 'Устранён',
  postmortem: 'Есть разбор',
  scheduled: 'Запланирован',
  in_progress: 'В процессе',
  verifying: 'Проверка',
  completed: 'Завершён',
}

function parseIncident(item, provider) {
  const timestamp = Date.parse(item?.updated_at || item?.created_at)
  if (typeof item?.id !== 'string' || typeof item.name !== 'string' || !Number.isFinite(timestamp)) return null

  return {
    id: `${provider.id}:${item.id}`,
    providerId: provider.id,
    providerName: provider.name,
    title: item.name,
    timestamp,
    label: incidentLabels[item.status] ?? 'Инцидент',
    active: ['investigating', 'identified', 'monitoring', 'in_progress', 'verifying'].includes(item.status),
    url: typeof item.shortlink === 'string' && item.shortlink.startsWith('https://') ? item.shortlink : provider.url,
  }
}

export function parseSummary(data) {
  if (typeof data?.status?.indicator !== 'string') throw new Error('Unreadable status')

  return {
    level: providerLevels[data.status.indicator] ?? 'unknown',
    components: Array.isArray(data.components)
      ? data.components.filter(item => typeof item?.name === 'string' && !item.group).map(item => ({
        id: item.id ?? item.name,
        name: item.name,
        level: componentLevels[item.status] ?? 'unknown',
      }))
      : [],
  }
}

export function parseIncidents(data, provider) {
  if (!Array.isArray(data?.incidents)) throw new Error('Unreadable incidents')
  return data.incidents.map(item => parseIncident(item, provider)).filter(Boolean)
}

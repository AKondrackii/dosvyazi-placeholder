<script setup>
import { computed, ref } from 'vue'
import Icon from './Icon.vue'
import StatusChanges from './StatusChanges.vue'
import StatusLabel from './StatusLabel.vue'
import { providers } from './providers.js'
import { useStatus } from './useStatus.js'

const props = defineProps({ isStatus: Boolean })
const { summaries, counts, incidents, historyFailures, watched, messages, refreshing, lastChecked, notificationPermission, refresh, toggleWatch, enableNotifications } = useStatus(props.isStatus)
const watchedOnly = ref(false)
const historyProvider = ref('')
const visibleServices = computed(() => watchedOnly.value ? providers.filter(provider => watched.value.includes(provider.id)) : providers)
const visibleIncidents = computed(() => incidents.value
  .filter(incident => !historyProvider.value || incident.providerId === historyProvider.value)
  .slice(0, 8))
const metricCards = computed(() => [
  { id: 'operational', label: 'Работают', value: counts.value.operational },
  { id: 'issues', label: 'Сбои и обслуживание', value: counts.value.issues },
  { id: 'unknown', label: 'Нет данных', value: counts.value.unknown },
])
const clock = new Intl.DateTimeFormat('ru-RU', { hour: '2-digit', minute: '2-digit' })
const calendar = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
const lastUpdate = computed(() => lastChecked.value ? `Проверено в ${clock.format(lastChecked.value)}` : 'Подключаемся к источникам')
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header class="site-header">
    <div class="shell header-layout">
      <a class="brand" href="/" aria-label="Upstream, главная"><img src="/mark.svg" alt="" width="34" height="34"><span>upstream<span class="brand-dot">.</span></span></a>
      <nav class="site-nav" aria-label="Основная навигация">
        <a href="/" :aria-current="!isStatus ? 'page' : undefined">Обзор</a>
        <a href="/status/" :aria-current="isStatus ? 'page' : undefined">Статус</a>
      </nav>
      <a class="header-sources" href="/#sources">Источники <Icon name="external" /></a>
    </div>
  </header>

  <main v-if="!isStatus" id="main" class="shell home">
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="kicker"><Icon name="pulse" /> Публичные данные о сбоях</p>
        <h1 id="home-title">Статус сервисов <span>в одном месте.</span></h1>
        <p class="lead">Проверьте, где возник сбой, прочитайте обновления поставщика и следите за изменениями в браузере.</p>
        <a class="button button-primary hero-button" href="/status/">Открыть статус <Icon name="arrow" /></a>
      </div>
      <section class="preview-panel" aria-labelledby="preview-title">
        <div class="preview-top">
          <div class="preview-title"><span class="preview-icon"><Icon name="pulse" /></span><h2 id="preview-title">Состояние сервисов</h2></div>
          <span class="preview-time">{{ lastUpdate }}</span>
        </div>
        <div class="preview-meter" aria-hidden="true">
          <span v-for="provider in providers" :key="provider.id" :data-level="summaries[provider.id].level"></span>
        </div>
        <ul class="preview-list">
          <li v-for="provider in providers.slice(0, 4)" :key="provider.id">
            <span class="provider-icon" :data-provider="provider.id" aria-hidden="true">{{ provider.initials }}</span>
            <strong>{{ provider.name }}</strong>
            <StatusLabel :level="summaries[provider.id].level" />
          </li>
        </ul>
        <div class="preview-footer"><span>{{ providers.length }} источников</span><a href="/status/">Все сервисы <Icon name="arrow" /></a></div>
      </section>
    </section>

    <StatusChanges :messages="messages" />

    <section class="features" aria-label="Возможности">
      <article>
        <span class="feature-icon"><Icon name="pulse" /></span>
        <h2>Статусы компонентов</h2>
        <p>Проверьте отдельные части сервиса, например GitHub Actions или API поставщика.</p>
      </article>
      <article>
        <span class="feature-icon"><Icon name="bell" /></span>
        <h2>Уведомления в браузере</h2>
        <p>Отметьте нужные сервисы, чтобы видеть изменения, пока открыта вкладка Upstream.</p>
      </article>
      <article>
        <span class="feature-icon"><Icon name="clock" /></span>
        <h2>История инцидентов</h2>
        <p>Читайте последние записи, проверяйте их статус и переходите к оригиналу.</p>
      </article>
    </section>

    <section id="sources" class="sources" aria-labelledby="sources-title">
      <div><h2 id="sources-title">Источники данных</h2><p>Upstream читает публичные API официальных страниц статуса.</p></div>
      <ul>
        <li v-for="provider in providers" :key="provider.id">
          <a :href="provider.url" target="_blank" rel="noopener noreferrer">{{ provider.name }} <Icon name="external" /></a>
        </li>
      </ul>
    </section>
  </main>

  <main v-else id="main" class="shell dashboard">
    <div class="dashboard-heading">
      <div>
        <h1>Статус сервисов</h1>
        <p>Данные официальных страниц статуса. Обновление каждые две минуты.</p>
      </div>
      <div class="dashboard-tools">
        <span>{{ lastUpdate }}</span>
        <button class="button button-outline" type="button" :disabled="refreshing" @click="refresh"><Icon name="refresh" /> {{ refreshing ? 'Обновляем' : 'Обновить' }}</button>
      </div>
    </div>

    <dl class="metrics" aria-label="Сводка по сервисам">
      <div v-for="metric in metricCards" :key="metric.id" :data-level="metric.id">
        <dt><i aria-hidden="true"></i>{{ metric.label }}</dt>
        <dd>{{ counts.loading === providers.length ? '—' : metric.value }}</dd>
      </div>
    </dl>

    <div class="notifications">
      <div><Icon name="bell" /><span>Отметьте сервисы, чтобы получать обновления в открытой вкладке.</span></div>
      <button v-if="notificationPermission === 'default'" type="button" class="text-button" @click="enableNotifications">Разрешить системные уведомления</button>
      <span v-else-if="notificationPermission === 'granted'" class="notification-state"><Icon name="check" /> Системные уведомления разрешены</span>
      <span v-else-if="notificationPermission === 'denied'" class="notification-state">Системные уведомления заблокированы браузером</span>
    </div>
    <StatusChanges :messages="messages" />

    <div class="dashboard-columns">
      <section aria-labelledby="services-title">
        <div class="panel-heading">
          <h2 id="services-title">Сервисы</h2>
          <div class="view-filter" role="group" aria-label="Фильтр сервисов">
            <button type="button" :aria-pressed="!watchedOnly" @click="watchedOnly = false">Все</button>
            <button type="button" :aria-pressed="watchedOnly" @click="watchedOnly = true">Отслеживаемые ({{ watched.length }})</button>
          </div>
        </div>
        <div v-if="visibleServices.length" class="service-list">
          <article v-for="provider in visibleServices" :key="provider.id" class="service-card">
            <div class="service-row">
              <span class="provider-icon" :data-provider="provider.id" aria-hidden="true">{{ provider.initials }}</span>
              <div class="service-name"><h3>{{ provider.name }}</h3><span>{{ provider.category }}</span></div>
              <StatusLabel :level="summaries[provider.id].level" />
              <button type="button" class="watch-button" :aria-label="`Отслеживать ${provider.name}`" :aria-pressed="watched.includes(provider.id)" @click="toggleWatch(provider.id)"><Icon name="bell" /></button>
            </div>
            <details class="service-details">
              <summary>Компоненты <Icon name="chevron" /></summary>
              <p v-if="summaries[provider.id].stale">Показаны данные последней успешной проверки.</p>
              <ul v-if="summaries[provider.id].components.length" class="component-list">
                <li v-for="component in summaries[provider.id].components" :key="component.id"><span>{{ component.name }}</span><StatusLabel :level="component.level" /></li>
              </ul>
              <p v-else>Список компонентов пока недоступен.</p>
              <a class="text-link" :href="provider.url" target="_blank" rel="noopener noreferrer">Официальный статус <Icon name="external" /></a>
            </details>
          </article>
        </div>
        <p v-else class="empty-state">Чтобы добавить сервис сюда, нажмите на колокольчик рядом с его названием.</p>
      </section>

      <section aria-labelledby="incidents-title">
        <div class="panel-heading">
          <h2 id="incidents-title">Инциденты</h2>
          <label class="sr-only" for="history-provider">Сервис в истории инцидентов</label>
          <select id="history-provider" v-model="historyProvider">
            <option value="">Все сервисы</option>
            <option v-for="provider in providers" :key="provider.id" :value="provider.id">{{ provider.name }}</option>
          </select>
        </div>
        <p v-if="historyFailures" class="history-note">История некоторых источников сейчас недоступна.</p>
        <ol v-if="visibleIncidents.length" class="timeline">
          <li v-for="incident in visibleIncidents" :key="incident.id">
            <div class="incident-meta"><span>{{ incident.providerName }}</span><time :datetime="new Date(incident.timestamp).toISOString()">{{ calendar.format(incident.timestamp) }}</time></div>
            <a class="incident-title" :href="incident.url" target="_blank" rel="noopener noreferrer">{{ incident.title }} <Icon name="external" /></a>
            <span class="incident-state" :class="{ 'incident-active': incident.active }">{{ incident.label }}</span>
          </li>
        </ol>
        <p v-else class="empty-state">{{ refreshing ? 'Загружаем историю…' : historyFailures === providers.length ? 'История сейчас недоступна.' : 'В ленте нет инцидентов для выбранных сервисов.' }}</p>
      </section>
    </div>
  </main>

  <footer class="site-footer">
    <div class="shell footer-layout">
      <a class="brand" href="/" aria-label="Upstream, главная"><img src="/mark.svg" alt="" width="29" height="29"><span>upstream<span class="brand-dot">.</span></span></a>
      <p>Данные из публичных API поставщиков</p>
      <a href="/#sources">Источники <Icon name="external" /></a>
    </div>
  </footer>
</template>

<script setup>
import Icon from './Icon.vue'

defineProps({ photoSource: { type: String, required: true } })

const email = 'hello@snowsky.store'
const addressMap = 'https://yandex.com/maps/org/aviapark/1200353900/?lang=ru'
</script>

<template>
  <footer class="site-footer">
    <div class="shell shop-info">
      <section id="delivery" class="delivery" aria-labelledby="delivery-title" tabindex="-1">
        <h2 id="delivery-title">Доставка</h2>
        <ul class="delivery-options">
          <li>
            <span class="info-icon"><Icon name="truck" /></span>
            <h3>Курьером</h3>
            <p>По Москве и Московской области. Дату и интервал доставки согласуем при подтверждении заказа.</p>
          </li>
          <li>
            <span class="info-icon"><Icon name="box" /></span>
            <h3>В пункт выдачи</h3>
            <p>По России. Срок и стоимость зависят от города и габаритов. Для лыж и сноубордов список пунктов уточняем отдельно.</p>
          </li>
          <li>
            <span class="info-icon"><Icon name="pin" /></span>
            <h3>Самовывоз</h3>
            <p>В Москве по предварительному согласованию. Перед поездкой дождитесь письма о готовности заказа.</p>
          </li>
        </ul>
      </section>

      <section id="contacts" class="shop-contacts" aria-labelledby="contacts-title" tabindex="-1">
        <h2 id="contacts-title">Контакты</h2>
        <p>Напишите нам по вопросам экипировки, размеров и заказов.</p>
        <a class="info-link contact-email" :href="`mailto:${email}`">{{ email }}</a>
        <div class="contact-address">
          <h3>Ориентир для самовывоза</h3>
          <p>Москва, Ходынский бульвар, 4<br>м. «ЦСКА»</p>
          <a class="text-link" :href="addressMap" target="_blank" rel="noopener">На карте <Icon name="diagonal" /></a>
        </div>
      </section>
    </div>

    <div class="shell footer-layout">
      <a class="brand" href="/" aria-label="SnowSky, главная">
        <span class="brand-icon"><Icon name="mountain" /></span>
        <span>snow<span class="brand-accent">sky</span><span class="brand-period">.</span></span>
      </a>
      <nav class="footer-nav" aria-label="Навигация в подвале">
        <a href="/catalog/">Каталог</a>
        <a href="#delivery">Доставка</a>
        <a href="#contacts">Контакты</a>
      </nav>
      <a class="photo-credit" :href="photoSource" target="_blank" rel="noopener">Фото склона · Unsplash <Icon name="diagonal" /></a>
    </div>
  </footer>
</template>

import '../scss/main.scss'

const periodPicker = document.querySelector('.period-picker')
const plans = document.querySelectorAll('.plan')

function showPrices(days) {
  for (const plan of plans) {
    plan.querySelector('[data-price]').textContent = plan.getAttribute(`data-price-${days}`)
    plan.querySelector('[data-period]').textContent = `за ${days} дней`
  }
}

function syncPrices() {
  const selected = periodPicker.querySelector('input:checked')
  showPrices(selected.value)
}

periodPicker.addEventListener('change', syncPrices)
window.addEventListener('pageshow', syncPrices)

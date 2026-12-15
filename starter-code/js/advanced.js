const menuButtonEl = document.querySelector('#menu-toggle')
const menuLinksEl = document.querySelector('#menu-links')
const loadButtonEl = document.querySelector('#load-results')
const loadingEl = document.querySelector('#loading')
const resultsEl = document.querySelector('#results')

menuButtonEl.addEventListener('click', () => {
  menuLinksEl.classList.toggle('open')
  menuButtonEl.setAttribute('aria-expanded', menuLinksEl.classList.contains('open'))
})

loadButtonEl.addEventListener('click', () => {
  loadButtonEl.disabled = true
  resultsEl.classList.add('hidden')
  loadingEl.classList.remove('hidden')

  setTimeout(() => {
    loadingEl.classList.add('hidden')
    resultsEl.classList.remove('hidden')
    loadButtonEl.disabled = false
  }, 2000)
})

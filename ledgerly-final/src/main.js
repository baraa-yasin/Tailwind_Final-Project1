import './style.css'

// Landing: mobile menu
const btn = document.getElementById('menu-btn')
const menu = document.getElementById('menu')
btn?.addEventListener('click', () => {
  const open = menu.classList.toggle('hidden') === false
  btn.setAttribute('aria-expanded', String(open))
})

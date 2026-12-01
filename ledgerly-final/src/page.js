import './style.css'

const $ = (s) => document.querySelector(s)
const put = (id, html) => { const el = $(id); if (el) el.innerHTML = html }
const badge = (s) => {
  const c = { Paid: 'bg-brand-50 text-brand-700', Active: 'bg-brand-50 text-brand-700', Shipped: 'bg-brand-50 text-brand-700',
    Pending: 'bg-amber-100 text-amber-800', Processing: 'bg-amber-100 text-amber-800', Trial: 'bg-amber-100 text-amber-800',
    Overdue: 'bg-red-100 text-red-800', Churned: 'bg-red-100 text-red-800' }[s]
  return `<span class="badge ${c}">${s}</span>`
}
const table = (heads, rows) => `<div class="overflow-x-auto"><table class="w-full min-w-[32rem] text-left text-sm">
  <thead class="text-muted"><tr>${heads.map((h) => `<th scope="col" class="px-5 py-3 font-medium">${h}</th>`).join('')}</tr></thead>
  <tbody class="divide-y divide-line">${rows.map((r) => `<tr class="hover:bg-canvas">${r.map((c) => `<td class="px-5 py-3">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`

// ---------- Shared shell (sidebar + top bar) on every dashboard page ----------
const pages = [['overview', 'Overview'], ['customers', 'Customers'], ['orders', 'Orders'], ['analytics', 'Analytics'], ['reports', 'Reports'], ['settings', 'Settings'], ['profile', 'Profile']]
const current = document.body.dataset.page
const content = $('#content')
document.body.className = 'lg:flex lg:h-screen'
document.body.insertAdjacentHTML('afterbegin', `
<div id="backdrop" class="fixed inset-0 z-10 hidden bg-ink/40 lg:hidden"></div>
<aside id="sidebar" class="fixed inset-y-0 left-0 z-20 w-64 -translate-x-full bg-ink p-4 text-white transition-transform duration-200 lg:static lg:translate-x-0">
  <a href="index.html" class="block px-3 py-2 text-lg font-extrabold">Ledgerly</a>
  <nav aria-label="Dashboard" class="mt-4"><ul class="space-y-1 text-sm font-medium">
    ${pages.map(([id, label]) => `<li><a href="${id}.html" ${id === current ? 'aria-current="page"' : ''} class="block rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white ${id === current ? 'bg-white/10' : 'text-white/70'}">${label}</a></li>`).join('')}
  </ul></nav>
</aside>`)
const wrap = document.createElement('div')
wrap.className = 'flex min-w-0 flex-1 flex-col lg:overflow-y-auto'
wrap.innerHTML = `<header class="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-white px-4 py-3">
  <button id="toggle" type="button" aria-expanded="false" aria-controls="sidebar" class="btn btn-outline lg:hidden">Menu</button>
  <h1 class="text-lg font-bold">${pages.find((p) => p[0] === current)[1]}</h1></header>`
content.className = 'flex-1 p-4 sm:p-6'
wrap.append(content)
document.body.append(wrap)

const sb = $('#sidebar'), bd = $('#backdrop'), tg = $('#toggle')
const setOpen = (open) => {
  sb.classList.toggle('-translate-x-full', !open)
  bd.classList.toggle('hidden', !open)
  tg.setAttribute('aria-expanded', String(open))
}
tg.addEventListener('click', () => setOpen(tg.getAttribute('aria-expanded') !== 'true'))
bd.addEventListener('click', () => setOpen(false))
document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false))

// ---------- Sample data + per-page rendering ----------
const customers = [['Studio Nour', 'nour@studio.co', 'Studio', badge('Active')], ['Olive & Co.', 'hi@olive.co', 'Solo', badge('Trial')],
  ['Haifa Labs', 'ops@haifalabs.io', 'Agency', badge('Active')], ['Cedar Studio', 'team@cedar.design', 'Studio', badge('Churned')], ['Maple Works', 'ap@maple.works', 'Solo', badge('Active')]]
const kpis = [['Revenue', '$18,420', '+12% vs last month'], ['Outstanding', '$6,900', '14 invoices'], ['Overdue', '$1,250', '3 need follow-up'], ['New customers', '27', '+5 this week']]
const months = [['Jun', 42], ['Jul', 55], ['Aug', 48], ['Sep', 70], ['Oct', 82], ['Nov', 100]]
const reports = [['Monthly revenue', 'Income by client for November.'], ['Aged receivables', 'Unpaid invoices grouped by days overdue.'], ['Tax summary', 'Totals and tax lines for the quarter.']]

put('#kpis', kpis.map(([l, v, n]) => `<article class="card p-5"><p class="text-sm text-muted">${l}</p><p class="mt-2 text-3xl font-extrabold">${v}</p><p class="mt-1 text-sm text-muted">${n}</p></article>`).join(''))
put('#recent', table(['Client', 'Invoice', 'Amount', 'Status'], [['Studio Nour', '#1042', '$4,200', badge('Paid')], ['Olive & Co.', '#1041', '$1,150', badge('Pending')], ['Haifa Labs', '#1039', '$1,250', badge('Overdue')]]))
put('#orders', table(['Order', 'Product', 'Customer', 'Total', 'Status'], [['#5012', 'Minimal Studio template', 'Studio Nour', '$12', badge('Shipped')], ['#5011', 'Contractor Pro template', 'Olive & Co.', '$18', badge('Processing')], ['#5010', 'Agency Suite template', 'Haifa Labs', '$24', badge('Paid')], ['#5009', 'Minimal Studio template', 'Maple Works', '$12', badge('Pending')]]))
put('#bars', months.map(([m, h]) => `<div class="flex flex-1 flex-col items-center gap-2"><div class="w-full rounded-t-md bg-brand-600" style="height:${h * 1.8}px" role="img" aria-label="${m}: ${h}% of target"></div><span class="text-xs text-muted">${m}</span></div>`).join(''))
put('#reports', reports.map(([t, d]) => `<article class="card flex flex-col p-5"><h3 class="font-bold">${t}</h3><p class="mt-1 flex-1 text-sm text-muted">${d}</p><button type="button" class="btn btn-outline mt-4">Download CSV</button></article>`).join(''))

const renderCustomers = (q = '') => {
  const rows = customers.filter((r) => (r[0] + r[1]).toLowerCase().includes(q.toLowerCase()))
  put('#customers', rows.length ? table(['Customer', 'Email', 'Plan', 'Status'], rows) : '<p class="p-5 text-sm text-muted">No customers match your search. Try a different name.</p>')
}
renderCustomers()
$('#search')?.addEventListener('input', (e) => renderCustomers(e.target.value))

$('#profile-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const email = $('#email'), bad = !/^\S+@\S+\.\S+$/.test(email.value)
  email.setAttribute('aria-invalid', String(bad))
  $('#email-err').classList.toggle('hidden', !bad)
  $('#saved').classList.toggle('hidden', bad)
})

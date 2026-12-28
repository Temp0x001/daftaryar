import { iranTimeZone } from './iran-time.js'

document.addEventListener('click',async e=>{if(e.target.id!=='copy')return;let t=document.querySelector('textarea');try{await navigator.clipboard.writeText(t.value);e.target.textContent='کپی شد'}catch{t.select();e.target.textContent='متن را دستی کپی کنید'}})
const num=n=>n.toLocaleString('fa-IR')

const headerDate = document.querySelector('.date')
const iranDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: iranTimeZone
})
function updateHeaderDate() {
  headerDate.textContent = iranDate.format(new Date())
}
updateHeaderDate()
setInterval(updateHeaderDate, 60_000)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateHeaderDate()
})

const menuToggle = document.querySelector('.menu-toggle')
const siteNav = document.querySelector('#site-nav')
menuToggle.hidden = false
menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', menuToggle.getAttribute('aria-expanded') === 'false')
})
menuToggle.closest('header').addEventListener('keydown', event => {
  if (event.key !== 'Escape' || menuToggle.getAttribute('aria-expanded') !== 'true' || !menuToggle.offsetWidth) return
  menuToggle.setAttribute('aria-expanded', 'false')
  if (siteNav.contains(document.activeElement)) menuToggle.focus()
})

function normalizeSearch(text) {
  return text.toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, digit => '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
    .replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
    .replace(/[\p{M}\u200c\u200dـ]/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

const form = document.querySelector('form[role="search"]')
if (form) {
  const field = form.querySelector('input[type="search"]')
  const results = document.querySelector('#results')
  const status = document.querySelector('#search-status')
  const entries = Array.from(results.querySelectorAll('a'), link => ({
    link, text: normalizeSearch(link.dataset.content)
  }))

  function find() {
    const query = normalizeSearch(field.value)
    if (!query) {
      results.hidden = true
      status.textContent = ''
      return
    }

    const terms = query.split(' ')
    let count = 0
    for (const { link, text } of entries) {
      link.hidden = !terms.every(term => text.includes(term))
      if (!link.hidden) count++
    }
    results.hidden = !count
    status.textContent = count ? num(count) + ' نتیجه' : 'موردی پیدا نشد'
  }

  field.addEventListener('input', find)
  form.addEventListener('submit', event => {
    event.preventDefault()
    find()
    if (status.textContent) status.scrollIntoView()
  })
}
const root=document.querySelector('#tasks')
if(root){
const k='daftar-'+location.pathname, memory={}
let save=true, a=[]
try{a=JSON.parse(localStorage.getItem(k)||'[]')}catch{save=false}
let boxes=[...root.querySelectorAll('input')]
boxes.forEach((b,j)=>b.checked=!!a[j])
function update(){memory[k]=boxes.map(b=>b.checked);let n=memory[k].filter(Boolean).length;root.querySelector('progress').value=n;root.querySelector('b').textContent=num(n)+' از '+num(boxes.length)+' مورد بررسی شد';try{localStorage.setItem(k,JSON.stringify(memory[k]))}catch{save=false}root.querySelector('small').textContent=save?'پیشرفت در این مرورگر ذخیره می‌شود.':'پیشرفت فقط تا بستن یا بارگذاری مجدد صفحه می‌ماند.'}
root.onchange=update;root.querySelector('#reset').onclick=()=>{if(confirm('همهٔ تیک‌های این فهرست پاک شوند؟')){boxes.forEach(b=>b.checked=false);update()}};update()
}

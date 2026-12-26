document.addEventListener('click',async e=>{if(e.target.id!=='copy')return;let t=document.querySelector('textarea');try{await navigator.clipboard.writeText(t.value);e.target.textContent='کپی شد'}catch{t.select();e.target.textContent='متن را دستی کپی کنید'}})
const num=n=>n.toLocaleString('fa-IR')

document.querySelector('.date').textContent=new Intl.DateTimeFormat('fa-IR',{weekday:'long',day:'numeric',month:'long'}).format(new Date())
const normal=s=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200cٔ‌ـ]/g,'').toLowerCase()
const form=document.querySelector('form')
if(form){
const field=form.querySelector('input'), results=document.querySelector('#results')
function find(){
results.hidden=false
let count=0
for(const link of results.querySelectorAll('a')){
link.hidden=!normal(decodeURIComponent(link.dataset.content)).includes(normal(field.value))
if(!link.hidden)count++
}
results.querySelector('b').textContent=count?num(count)+' نتیجه':'موردی پیدا نشد'
}
form.onsubmit=e=>{e.preventDefault();find();results.scrollIntoView()}
field.oninput=()=>{if(field.value)find();else results.hidden=true}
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

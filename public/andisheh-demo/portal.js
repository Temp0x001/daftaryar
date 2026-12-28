'use strict';
const demo = location.hostname === 'temp0x001.github.io';
const view = document.querySelector('#view'), notice = document.querySelector('#status'), exit = document.querySelector('#exit');
const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const roles = { office:'مدیر', teacher:'دبیر', parent:'ولی' };
let token='', state={}, busy=false;
const fake = {role:'', students:[{id:1,name:'آوا روشن‌دل',class_name:'هفتم ۱'},{id:2,name:'مانی سپیدار',class_name:'هفتم ۱'}], reports:[{id:1,student:1,name:'آوا روشن‌دل',month:'آبان ۱۴۰۵',subject:'علوم تجربی',score:'18.5',note:'در فعالیت گروهی مشارکت خوبی داشت.',status:'published'},{id:2,student:2,name:'مانی سپیدار',month:'آبان ۱۴۰۵',subject:'علوم تجربی',score:'16',note:'تمرین فصل سوم را مرور کند.',status:'pending'}]};
function simulate(action,d){
 if(action==='login') fake.role=d.role;
 if(action==='logout') fake.role='';
 if(action==='report'){const student=fake.students.find(s=>s.id===Number(d.student));fake.reports.unshift({...d,id:Date.now(),student:student.id,name:student.name,status:'pending'});}
 if(action==='review') fake.reports.find(r=>r.id===Number(d.id)).status=d.decision;
 return {...fake,students:fake.role==='parent'?fake.students.slice(0,1):fake.students,reports:fake.role==='parent'?fake.reports.filter(r=>r.student===1&&r.status==='published'):fake.reports};
}
async function request(action='state',data={}){
 if(demo)return simulate(action,data);
 const response=await fetch('api.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,token,...data})});
 const body=await response.json();if(!response.ok)throw Error(body.error||'عملیات انجام نشد.');
 token=body.token;return body;
}
const field=(name,label,type='text')=>`<label>${label}<input required name="${name}" type="${type}" maxlength="160"></label>`;
const form=(action,body,label)=>`<form class="login-form" data-action="${action}">${body}<button class="primary">${label}</button></form>`;
const card=(title,body)=>`<section class="card"><h2>${title}</h2>${body}</section>`;
function render(){
 exit.hidden=!state.role;
 if(!state.role){
  view.innerHTML=card(state.setup?'راه‌اندازی حساب مدیر':'ورود',demo?'<p>همهٔ نام‌ها و گزارش‌ها ساختگی‌اند. نقش خود را برای دیدن گردش کار انتخاب کنید.</p>'+form('login','<label>نقش<select name="role"><option value="office">مدیر</option><option value="teacher">دبیر</option><option value="parent">ولی</option></select></label>','ورود به نمایش'):form(state.setup?'setup':'login',(state.setup?field('key','کلید راه‌اندازی','password'):'')+field('username','نام کاربری')+field('password','گذرواژه','password'),state.setup?'ساخت حساب مدیر':'ورود'));return;
 }
 const opt=(rows,label)=>rows.map(s=>`<option value="${esc(s.id)}">${esc(s[label])}</option>`).join('');
 const select=(name,label,opts)=>`<label>${label}<select name="${name}" required>${opts}</select></label>`;
 const labels={pending:'منتظر بررسی',published:'منتشرشده',returned:'نیاز به اصلاح'};
 const reports=state.reports.map(r=>`<tr><th scope="row">${esc(r.name)}</th><td>${esc(r.month)} · ${esc(r.subject)}</td><td>${esc(r.score)}</td><td>${esc(r.note)}</td><td>${labels[r.status]||''}${state.role==='office'&&r.status==='pending'?form('review',`<input type="hidden" name="id" value="${esc(r.id)}">`+select('decision','تصمیم','<option value="published">انتشار برای ولی</option><option value="returned">بازگشت به دبیر</option>'),'اعمال تصمیم'):''}</td></tr>`).join('');
 let actions='';
 if(state.role==='teacher'&&state.students.length) actions=card('گزارش ماهانه',form('report',select('student','دانش‌آموز',opt(state.students,'name'))+field('month','ماه و سال')+field('subject','درس')+field('score','نمره از ۲۰')+'<label>گزارش<textarea name="note" required maxlength="2000"></textarea></label>','ارسال برای بررسی'));
 if(state.role==='office'&&!demo){
  actions=card('حساب کاربری',form('account',select('role','نقش','<option value="teacher">دبیر</option><option value="parent">ولی</option>')+field('username','نام کاربری')+field('password','گذرواژهٔ اولیه','password'),'ساخت حساب'))+card('دانش‌آموز',form('student',field('name','نام دانش‌آموز')+field('class_name','نام کلاس')+select('parent','حساب ولی',opt(state.accounts.filter(a=>a.role==='parent'),'username')),'افزودن دانش‌آموز'))+card('انتساب دبیر',form('assign',select('student','دانش‌آموز',opt(state.students,'name'))+select('teacher','دبیر',opt(state.accounts.filter(a=>a.role==='teacher'),'username')),'ذخیرهٔ انتساب'));
 }
 view.innerHTML=`<p class="context">${roles[state.role]} ${demo?'· نمایش ساختگی':''}</p><div class="office-layout">`+card(state.role==='parent'?'کارنامهٔ ماهانهٔ فرزند':'گزارش‌ها',reports?`<div class="table-wrap"><table><thead><tr><th>دانش‌آموز</th><th>ماه و درس</th><th>نمره</th><th>گزارش دبیر</th><th>وضعیت</th></tr></thead><tbody>${reports}</tbody></table></div>`:'<p>گزارشی برای نمایش وجود ندارد.</p>')+`<div>${actions}</div></div>`;
}
async function update(action,data){
 if(busy)return;busy=true;notice.textContent='';
 try{state=await request(action,data);render();if(!['state','login','logout'].includes(action))notice.textContent='تغییر ذخیره شد.';}
 catch(e){notice.textContent=e.message;}finally{busy=false;}
}
view.addEventListener('submit',e=>{e.preventDefault();update(e.target.dataset.action,Object.fromEntries(new FormData(e.target)));});
exit.addEventListener('click',()=>update('logout'));
update('state');


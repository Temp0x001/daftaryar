'use strict';
window.AndishehPreview = (() => {
  const key = 'andisheh-preview-data-v1';
  const accounts = [
    {id:'admin',role:'admin',fullname:'مدیر نمونه'},
    {id:'teacher',role:'teacher',fullname:'دبیر نمونهٔ ریاضی'},
    {id:'teacher2',role:'teacher',fullname:'دبیر نمونهٔ علوم'},
    {id:'parent',role:'parent',fullname:'ولی نمونهٔ اول'},
    {id:'parent2',role:'parent',fullname:'ولی نمونهٔ دوم'},
  ];
  let user;
  const role = () => accounts.find(row=>row.id===user)?.role;
  const isAdmin = () => role()==='admin';
  const mean = numbers => numbers.length ? numbers.reduce((a,b)=>a+b,0)/numbers.length : null;
  const canRoom = r => isAdmin() || role()==='teacher' && db.assign.some(a=>a.room===r&&a.teacher===user);
  const canSheet = (r,s) => isAdmin() || role()==='teacher' && db.assign.some(a=>a.room===r&&a.sub===s&&a.teacher===user);
  const canCourse = id => isAdmin() || role()==='teacher' && db.courses.some(c=>c.id===id&&c.teacher===user);
  const write = () => { try { localStorage.setItem(key,JSON.stringify(db)); } catch {} };
  const averageCard = (state,r,p) => {
    const subjects=state.subjects.filter(s=>s.active);
    const students=state.kids.filter(k=>k.room===r&&k.active);
    const sheets=subjects.map(s=>state.sheets.find(x=>x.room===r&&x.period===p&&x.sub===s.id));
    if(!subjects.length||!students.length||sheets.some(s=>!s?.finalized)) throw Error('همهٔ درس‌ها باید ثبت نهایی شوند.');
    return students.map(k=>{
      const scores=[];
      const items=subjects.map((s,i)=>{
        const {cols,rows}=sheets[i].body, values=rows[k.id];
        if(!values||values.length!==cols.length||values.includes('')) throw Error('نمرات دانش‌آموزان کامل نیست.');
        const score=mean(values.filter(v=>v!=='×').map(Number));
        if(s.counts&&score!==null) scores.push(score);
        return {name:s.title,cols,values,score};
      });
      return {kid:k.id,room:r,period:p,body:{name:k.fullname,room:state.rooms.find(x=>x.id===r).title,p,items,avg:mean(scores)}};
    });
  };

  function seed(){
    const rooms=[[71,'هفتم یک'],[72,'هفتم دو'],[73,'هفتم سه'],[81,'هشتم'],[91,'نهم یک'],[92,'نهم دو']]
      .map(([id,title])=>({id,title,grade:Math.floor(id/10)}));
    const subjects=['ادبیات','علوم تجربی','پیام‌های آسمانی','مطالعات اجتماعی','زبان انگلیسی','املاء','عربی','ریاضی']
      .map((title,i)=>({id:i+1,title,counts:true,active:true}));
    const kids=rooms.flatMap(({id:room},i)=>Array.from({length:4},(_,j)=>({
      id:4*i+j+1,room,active:true,fullname:'دانش‌آموز نمونه '+room+'–'+(j+1),
      parent_id:j===0?({71:'parent',72:'parent2'}[room]||null):null,
    })));
    const assign=rooms.flatMap(({id:room})=>subjects.map(({id:sub})=>({room,sub,teacher:({2:'teacher2',8:'teacher'}[sub]||null)})));
    const courses=[7,8,9].flatMap((grade,i)=>[
      {id:2*i+1,grade,teacher:'teacher',title:'ریاضی',active:true},
      {id:2*i+2,grade,teacher:'teacher2',title:'علوم تجربی',active:true},
    ]);
    const reports=courses.map(c=>({course:c.id,period:16869,state:c.grade===7?3:2,rev:1,body:{
      sessions:'8',date:'۱۴۰۵/۱۰/۰۱',topics:[['مرور فصل نمونه','۱۰ تا ۲۰',1]],acts:['حل تمرین کتاب یا دفتر'],
      tests:['آزمونک'],goal:'تقویت توانایی حل مسئله',plan:'مرور و تمرین بیشتر',note:'',
    }}));
    const periods=[16867,16868,16869];
    const months=rooms.flatMap(({id:room})=>periods.map(period=>({room,period,locked:period<16869,live:period<16869})));
    const sheets=months.flatMap(({room,period,locked})=>subjects.map(({id:sub})=>({
      room,period,sub,rev:1,finalized:locked,body:{cols:['آزمون','تکلیف'],rows:Object.fromEntries(
        kids.filter(k=>k.room===room).map(k=>[k.id,[String(14+(k.id+sub+period)%7),String(13+(k.id+sub+period+2)%8)]])
      )},
    })));
    const state={profiles:accounts,rooms,subjects,kids,assign,courses,reports,months,sheets,cards:[]};
    state.cards=months.filter(m=>m.live).flatMap(m=>averageCard(state,m.room,m.period));
    return state;
  }

  let db=seed();
  try{
    const saved=JSON.parse(localStorage.getItem(key)||'null');
    if(saved&&Object.keys(db).every(k=>Array.isArray(saved[k]))) db=saved;
    const id=sessionStorage.getItem(key);
    if(accounts.some(row=>row.id===id)) user=id;
  }catch{}

  function canRead(table,x){
    if(isAdmin())return true;
    if(!user)return false;
    switch(table){
      case 'profiles':return x.id===user;
      case 'rooms':return canRoom(x.id);
      case 'kids':case 'months':return canRoom(x.room);
      case 'subjects':return role()==='teacher'&&db.assign.some(a=>a.sub===x.id&&a.teacher===user);
      case 'assign':return role()==='teacher'&&x.teacher===user;
      case 'courses':return canCourse(x.id);
      case 'reports':return canCourse(x.course);
      case 'sheets':return canSheet(x.room,x.sub);
      case 'cards':return role()==='parent'&&db.kids.some(k=>k.id===x.kid&&k.active&&k.parent_id===user)&&
        db.months.some(m=>m.room===x.room&&m.period===x.period&&m.live);
      default:return false;
    }
  }

  function result(fn){
    try{return {data:structuredClone(fn()),error:null};}
    catch(error){return {data:null,error:{message:error.message}};}
  }
  function put(rows,value,fields){
    const old=rows.find(row=>fields.every(k=>row[k]===value[k]));
    if(old)Object.assign(old,value);
    else rows.push(value);
  }

  function query(table){
    let op='select',value,keys;
    const filters=[];
    const match=row=>filters.every(([k,v])=>row[k]===v);
    function choose(action,data,options){op=action;value=data;keys=options?.onConflict?.split(',');return chain;}
    const chain={
      select:()=>choose('select'),
      eq:(k,v)=>{filters.push([k,v]);return chain;},
      update:data=>choose('update',data),
      insert:data=>choose('insert',data),
      upsert:(data,options)=>choose('upsert',data,options),
      then:(resolve,reject)=>Promise.resolve(result(()=>{
        const rows=db[table];
        if(!Array.isArray(rows))throw Error('فهرست موجود نیست.');
        if(op==='select')return rows.filter(row=>match(row)&&canRead(table,row));
        if(!isAdmin()||!['courses','subjects','assign','kids'].includes(table))throw Error('این عملیات فقط در اختیار مدیر است.');
        if(op==='update')rows.filter(match).forEach(row=>Object.assign(row,value));
        else for(const entry of [].concat(value)){
          const existing=keys&&rows.find(row=>keys.every(k=>row[k]===entry[k]));
          if(existing)Object.assign(existing,entry);
          else rows.push(table==='assign'?{...entry}:{id:1+rows.reduce((n,r)=>Math.max(n,r.id||0),0),...entry});
        }
        write();
        return null;
      })).then(resolve,reject),
    };
    return chain;
  }

  const operations={
    demo_save_report({c,p,b,s,v}){
      const course=db.courses.find(x=>x.id===c),old=db.reports.find(x=>x.course===c&&x.period===p);
      if(!course||!canCourse(c)||(old?.rev??0)!==v||(!isAdmin()&&(!course.active||old?.state===3||![1,2].includes(s))))throw Error('این گزارش بسته است یا نیاز به تازه‌سازی دارد.');
      if([2,3].includes(s)&&(!b.sessions||!b.date||!b.goal||!b.plan||!b.topics?.length))throw Error('تعداد جلسات، تاریخ، مبحث، هدف و برنامه را تکمیل کنید.');
      if(!isAdmin())b.note=old?.body.note??'';
      put(db.reports,{course:c,period:p,body:b,state:s,rev:v+1},['course','period']);
      return null;
    },
    demo_save_sheet({r,s,p,b,f,v}){
      const old=db.sheets.find(x=>x.room===r&&x.period===p&&x.sub===s);
      if(!canSheet(r,s)||!db.subjects.some(x=>x.id===s&&x.active))throw Error('این درس در دسترس شما نیست.');
      if((old?.rev??0)!==v||(!isAdmin()&&old?.finalized)||db.months.some(m=>m.room===r&&m.period===p&&m.locked))throw Error('ثبت بسته است یا نسخه تغییر کرده.');
      const students=db.kids.filter(k=>k.room===r&&k.active);
      if((f&&!students.length)||!b.cols.length||b.cols.length>20||b.cols.some(c=>c.length>35||f&&!c.trim()))throw Error('تعداد دانش‌آموزان و عنوان ستون‌ها را بررسی کنید.');
      const rows={};
      for(const k of students)rows[k.id]=b.cols.map((_,i)=>{
        const value=b.rows[k.id]?.[i]??'';
        if(value===''&&f)throw Error('همهٔ خانه‌ها را تکمیل کنید.');
        if(value!==''&&value!=='×'&&(!/^\d{1,2}(\.\d{1,2})?$/.test(value)||Number(value)>20))throw Error('نمره باید بین صفر و ۲۰ باشد.');
        return value;
      });
      put(db.sheets,{room:r,sub:s,period:p,body:{cols:b.cols,rows},finalized:f,rev:v+1},['room','sub','period']);
      return v+1;
    },
    demo_month_action({r,p,action}){
      if(!isAdmin())throw Error('این عملیات فقط در اختیار مدیر است.');
      const old=db.months.find(m=>m.room===r&&m.period===p);
      const month={room:r,period:p,locked:old?.locked??false,live:false};
      if(action==='unlock')month.locked=false;
      if(action==='lock'||action==='publish'){
        if(!month.locked){
          const cards=averageCard(db,r,p);
          db.cards=db.cards.filter(c=>c.room!==r||c.period!==p).concat(cards);
        }
        month.locked=true;
        month.live=action==='publish';
      }
      put(db.months,month,['room','period']);
      return null;
    },
  };

  function choose(id){
    user=id;
    try{if(id)sessionStorage.setItem(key,id);else sessionStorage.removeItem(key);}catch{}
  }
  return {
    accounts:structuredClone(accounts),
    from:name=>query(name.replace(/^demo_/,'')),
    rpc:(name,args)=>result(()=>{
      const operation=operations[name];
      if(!operation)throw Error('عملیات پیدا نشد.');
      const value=operation(args);
      write();
      return value;
    }),
    auth:{
      getSession:()=>result(()=>({session:user?{user:{id:user}}:null})),
      signIn:id=>result(()=>{if(!accounts.some(row=>row.id===id))throw Error('حساب نمونه پیدا نشد.');choose(id);return null;}),
      signOut:()=>result(()=>{choose(null);return null;}),
    },
    reset:()=>result(()=>{choose(null);db=seed();write();return null;}),
  };
})();

const PAGES=[['index.html','Главная'],['catalog.html','Каталог'],['care.html','Уход за цветами'],['order.html','Заказ'],['author.html','Об авторе']];
const cur=location.pathname.split('/').pop()||'index.html';
const nav=document.createElement('div');nav.className='nav';
nav.innerHTML='<a class="logo" href="index.html">🌸 Розовая роза</a>'+PAGES.map(p=>`<a class="lnk${p[0]==cur?' active':''}" href="${p[0]}">${p[1]}</a>`).join('');
document.body.prepend(nav);
const foot=document.createElement('div');foot.className='foot';foot.textContent='© 2026 Цветочный магазин «Розовая роза»';document.body.append(foot);
const $=s=>document.querySelector(s);
const load=u=>Promise.resolve(u.includes('flowers')?FLOWERS:AUTHOR);
const err=e=>console.error(e);
if($('#catalog'))load('data/flowers.json').then(d=>{
 $('#catalog').innerHTML=d.map(f=>`<div class="card"><div class="ico" style="background:url(${f.photo||''}) center/cover;${f.photo?'font-size:0':''}">${f.icon}</div><h3>${f.name}</h3><p>${f.desc}</p><div class="price">${f.price} ₽</div><br><a class="btn" href="order.html?item=${encodeURIComponent(f.name)}">Заказать</a></div>`).join('');
}).catch(err);
if($('#bouquet'))load('data/flowers.json').then(d=>{
 const q=new URLSearchParams(location.search).get('item');
 $('#bouquet').innerHTML=d.map(f=>`<option value="${f.name}"${f.name==q?' selected':''}>${f.name} — ${f.price} ₽</option>`).join('');
}).catch(err);
if($('#author'))load('data/author.json').then(d=>{
 const ph=p=>`<div class="photo" style="${p.photo?`background-image:url(${p.photo})`:''}">${p.photo?'':p.name[0]}</div>`;
 const lnk=p=>(p.links||[]).map(l=>`<a href="${l[1]}">${l[0]}</a>`).join(' · ');
 const person=p=>`<div class="person">${ph(p)}<div><b>${p.name}</b><br>${p.role}<br><a href="mailto:${p.email}">${p.email}</a><br>${lnk(p)}</div></div>`;
 $('#program').innerHTML=`<p>${d.program.desc}</p><a class="btn" href="${d.program.url}">Сайт образовательной программы</a>`;
 $('#student').innerHTML=person(d.student);
 $('#head').innerHTML=person(d.head);
 $('#manager').innerHTML=person(d.manager);
}).catch(err);

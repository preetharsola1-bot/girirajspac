const $=s=>document.querySelector(s);
document.documentElement.classList.add('motion-ready');
const KEY='girirajSpaceProperties_v1';
let properties=JSON.parse(localStorage.getItem(KEY)||'[]');
const save=()=>localStorage.setItem(KEY,JSON.stringify(properties));
$('#year').textContent=new Date().getFullYear();
$('#menu').addEventListener('click',()=>$('#navlinks').classList.toggle('show'));
document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>$('#navlinks').classList.remove('show')));
function renderListings(){
 const q=$('#searchInput').value.toLowerCase(),type=$('#typeFilter').value,city=$('#cityFilter').value;
 const filtered=properties.filter(p=>(!q||(p.name+' '+p.location+' '+p.description).toLowerCase().includes(q))&&(!type||p.type===type)&&(!city||p.location===city));
 $('#listingGrid').innerHTML=filtered.length?filtered.map(p=>`<article class="listing-card"><div class="listing-photo">${p.images&&p.images.length?`<img src="${p.images[0]}" alt="${escapeHtml(p.name)}">`:`<div class="photo-empty"><span class="plus">＋</span><small>Property image to be added</small></div>`}</div><div class="listing-body"><span class="tag">${escapeHtml(p.status||'Available')} · ${escapeHtml(p.type)}</span><h3>${escapeHtml(p.name)}</h3><div class="location">⌖ ${escapeHtml(p.location)}</div><div class="listing-meta"><span>${escapeHtml(p.area||'Area on request')}</span><b>${escapeHtml(p.price||'Price on request')}</b></div>${p.description?`<p style="font-size:12px;line-height:1.7;color:#69756e">${escapeHtml(p.description)}</p>`:''}<a class="btn" style="margin-top:8px" href="#contact">Enquire ↗</a></div></article>`).join(''):`<div class="empty-state"><strong>${properties.length?'No matching properties found.':'Our property portfolio is being curated.'}</strong>${properties.length?'Try changing your search or filters.':'New opportunities will be showcased here. Please contact us to discuss your requirements.'}</div>`;
 observeReveal();
 const cities=[...new Set(properties.map(p=>p.location))];const old=city;$('#cityFilter').innerHTML='<option value="">All locations</option>'+cities.map(c=>`<option>${escapeHtml(c)}</option>`).join('');$('#cityFilter').value=cities.includes(old)?old:'';
}
function escapeHtml(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
['#searchInput','#typeFilter','#cityFilter'].forEach(s=>$(s).addEventListener(s==='#searchInput'?'input':'change',renderListings));
function renderAdmin(){ $('#adminList').innerHTML=properties.length?properties.map(p=>`<div class="admin-row"><span><b>${escapeHtml(p.name)}</b><br><small>${escapeHtml(p.location)} · ${escapeHtml(p.type)}</small></span><button class="delete" data-id="${p.id}">Delete</button></div>`).join(''):'<p class="notice">No properties added yet.</p>';document.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>{properties=properties.filter(p=>p.id!==b.dataset.id);save();renderListings();renderAdmin();}));}
$('#adminTrigger').onclick=()=>$('#adminModal').classList.add('open');$('#closeAdmin').onclick=()=>$('#adminModal').classList.remove('open');
$('#adminModal').addEventListener('click',e=>{if(e.target===$('#adminModal'))$('#adminModal').classList.remove('open')});
$('#loginBtn').onclick=()=>{if($('#adminPassword').value==='admin123'){$('#loginArea').classList.add('hidden');$('#managerArea').classList.remove('hidden');renderAdmin();}else alert('Incorrect password');};
$('#logoutBtn').onclick=()=>{$('#managerArea').classList.add('hidden');$('#loginArea').classList.remove('hidden');$('#adminPassword').value='';};
$('#propertyForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,fd=new FormData(f),files=[...$('#imageUpload').files];const images=await Promise.all(files.map(file=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})));properties.unshift({id:Date.now().toString(),name:fd.get('name'),type:fd.get('type'),location:fd.get('location'),area:fd.get('area'),price:fd.get('price'),status:fd.get('status'),description:fd.get('description'),images});try{save();}catch(err){properties.shift();alert('Browser storage is full. Try fewer or smaller images. For production, use cloud image storage.');return;}f.reset();renderListings();renderAdmin();alert('Property added to this browser.');});
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target);const body=`Name: ${d.get('name')}%0D%0APhone: ${d.get('phone')}%0D%0AEmail: ${d.get('email')}%0D%0AInterest: ${d.get('interest')}%0D%0AMessage: ${d.get('message')}`;const email='[ADD-YOUR-EMAIL-HERE]';if(email.includes('ADD-YOUR')){alert('Please add your business email in the contact form script before publishing.');return;}location.href=`mailto:${email}?subject=Website enquiry - Giriraj Space&body=${body}`;});

let revealObserver;

function setupRevealElements(){
 document.querySelectorAll('.section-head').forEach(el=>el.classList.add('reveal'));
 document.querySelectorAll('.about-art').forEach(el=>el.classList.add('reveal-left'));
 document.querySelectorAll('.about-copy').forEach(el=>el.classList.add('reveal-right'));
 document.querySelectorAll('.contact-copy').forEach(el=>el.classList.add('reveal-left'));
 document.querySelectorAll('.contact-form').forEach(el=>el.classList.add('reveal-right'));

 ['.service','.client-card','.listing-card','.step'].forEach(selector=>{
  document.querySelectorAll(selector).forEach((el,index)=>{
   el.classList.add('reveal');
   el.style.setProperty('--reveal-delay',`${(index%4)*90}ms`);
  });
 });
}

function observeReveal(){
 if(!('IntersectionObserver' in window)){document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>el.classList.add('is-visible'));return;}
 if(!revealObserver){
  revealObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
   });
  },{threshold:.12,rootMargin:'0px 0px -40px'});
 }
 document.querySelectorAll('.reveal:not(.is-visible),.reveal-left:not(.is-visible),.reveal-right:not(.is-visible)').forEach(el=>revealObserver.observe(el));
}

setupRevealElements();
renderListings();

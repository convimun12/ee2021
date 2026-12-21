'use strict';

const PATHS={
 x:'M6 6l12 12M18 6 6 18',menu:'M3 6h18M3 12h18M3 18h18',search:'M20.5 20.5l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0',
 share:'M4 12v7q0 2 2 2h12q2 0 2-2v-7M12 15V3M7 8l5-5 5 5',bin:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
 spark:'M10 4Q9 12 2 13Q9 14 10 22Q11 14 18 13Q11 12 10 4ZM19 2v6m-3-3h6',plus:'M12 5v14M5 12h14',send:'M3 3l18 9L3 21l3-9zM6 12h15',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',mark:'M6 3h12v18l-6-4-6 4z',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 folder:'M3 4h7l3 3h8v13H3zM3 10h18',list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',quiz:'M4 7h16v14H4zM7 3h10M9 14l2 2 4-4',
 edit:'M3 21l1-5L17 3l4 4L8 20zM14 6l4 4',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',
 zoom:'M4 10V4h6M20 10V4h-6M4 14v6h6M20 14v6h-6',file:'M5 3h9l5 5v13H5zM14 3v5h5M9 12h6M9 16h6',
 restore:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6M12 7v6l3 2',circle:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',pen:'M4 19l1-4L17 3l4 4L9 19H4ZM3 22h18',
 users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${PATHS[k]}"/></svg>`;
const $=s=>document.getElementById(s), $$=s=>[...document.querySelectorAll(s)], sec=id=>BANK.sections.find(o=>o.id===id);
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function renderTex(expr,displayMode=false){
 const tex=String(expr||'').trim();
 if(!tex)return '';
 if(window.katex){
  try{return katex.renderToString(tex,{displayMode,throwOnError:false,strict:'ignore'})}
  catch{}
 }
 return `<code class="texfallback">${esc(tex)}</code>`;
}
const richPlain=s=>esc(s).replace(/([A-Za-zΔ]+)\[([^\]\n]{1,10})\]/g,'<span class="math">$1<sub>$2</sub></span>');
function rich(s){
 const str=String(s??'');
 const re=/(\\\([\s\S]*?\\\)|\$(?!\s)[^$\n]+?(?<!\s)\$)/g;
 let out='',last=0,m;
 while((m=re.exec(str))){
  if(m.index>last)out+=richPlain(str.slice(last,m.index));
  const tok=m[0];
  const expr=tok.startsWith('\\(')?tok.slice(2,-2):tok.slice(1,-1);
  out+=renderTex(expr,false);
  last=re.lastIndex;
 }
 if(last<str.length)out+=richPlain(str.slice(last));
 return out;
}
function renderAnswer(text){
 const str=String(text??'');
 const re=/(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$)/g;
 let out='',last=0,m;
 const pushParas=chunk=>{
  for(const line of chunk.split('\n').map(t=>t.trim()).filter(Boolean)){
   out+=`<p>${rich(line)}</p>`;
  }
 };
 while((m=re.exec(str))){
  if(m.index>last)pushParas(str.slice(last,m.index));
  const tok=m[0];
  const expr=tok.slice(2,-2);
  out+=`<div class="mathblock">${renderTex(expr,true)}</div>`;
  last=re.lastIndex;
 }
 if(last<str.length)pushParas(str.slice(last));
 return out;
}
const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').replace(/[\[\]]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const safeid=()=>Date.now()*100+Math.floor(Math.random()*100);
const box=$('box'),chat=$('chat'),KEY='ee2021:local:v2';
const ORIG_IDS=new Set(BANK.items.map(x=>x.id));
const isOriginal=id=>ORIG_IDS.has(id);
const ico=(a,k,tip,cl='')=>`<button type="button" class="icon ${cl}" data-action="${a}" title="${esc(tip)}" aria-label="${esc(tip)}">${icon(k)}</button>`;
const btn=(a,t,cl='outline',k='')=>`<button type="button" class="${cl}" data-action="${a}">${k?icon(k):''}${t}</button>`;
$$('[data-icon]').forEach(e=>{e.innerHTML=icon(e.dataset.icon);if(e.title)e.setAttribute('aria-label',e.title)});

// Dữ liệu cá nhân (lưu riêng trên từng máy): tiến độ Đã thuộc, Đã lưu, tên & mã phòng, cộng bản dự phòng cục bộ khi chưa bật Firebase.
let local={clientId:'',profile:{name:'',room:''},progress:{},last:'1.1',localShared:{added:{},edits:{}}};
let badStore=false;
try{
 const stored=JSON.parse(localStorage.getItem(KEY));
 if(stored&&typeof stored==='object'){
  if(typeof stored.clientId==='string'&&stored.clientId)local.clientId=stored.clientId;
  if(stored.profile)local.profile={name:String(stored.profile.name||''),room:String(stored.profile.room||'')};
  if(stored.progress&&typeof stored.progress==='object')local.progress=stored.progress;
  if(sec(stored.last))local.last=stored.last;
  if(stored.localShared&&typeof stored.localShared==='object'){
   local.localShared={
    added:stored.localShared.added&&typeof stored.localShared.added==='object'?stored.localShared.added:{},
    edits:stored.localShared.edits&&typeof stored.localShared.edits==='object'?stored.localShared.edits:{}
   };
  }
 }
}catch{badStore=true}
if(!local.clientId){
 local.clientId='c_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,8);
 try{localStorage.setItem(KEY,JSON.stringify(local))}catch{}
}

// Hỗ trợ đường dẫn mời nhanh ?room=xxx
try{
 const params=new URLSearchParams(location.search);
 const inviteRoom=(params.get('room')||'').trim();
 if(inviteRoom){
  local.profile.room=inviteRoom;
  params.delete('room');
  const qs=params.toString();
  history.replaceState(null,'',location.pathname+(qs?'?'+qs:'')+location.hash);
 }else if(!local.profile.room&&window.DEFAULT_ROOM_CODE){
  local.profile.room=String(window.DEFAULT_ROOM_CODE).trim();
 }
}catch{}

// Kho câu hỏi đồng bộ từ Firebase (khi đã kết nối phòng)
let remote={added:{},edits:{}};
let members={};
let presenceErr='';
let syncStatus={state:'local',error:''};
let lastLocalWriteAt=0;

const usingCloud=()=>Sync.isConfigured()&&!!local.profile.room.trim();
const shared=()=>usingCloud()?remote:local.localShared;
const authorName=()=>local.profile.name.trim()||'Thành viên';
const currentLabel=()=>view==='section'?current:({all:'Tất cả',stars:'Đã lưu',mine:'Nhóm thêm',trash:'Thùng rác'}[view]||current);

function fmtAgo(ts){
 const n=Number(ts);
 if(!n||!Number.isFinite(n))return 'chưa rõ';
 const diff=Math.max(0,Math.floor((Date.now()-n)/1000));
 if(diff<45)return 'vừa xong';
 if(diff<3600)return Math.floor(diff/60)+' phút trước';
 if(diff<86400)return Math.floor(diff/3600)+' giờ trước';
 const days=Math.floor(diff/86400);
 if(days===1)return 'hôm qua';
 if(days<30)return days+' ngày trước';
 return new Date(n).toLocaleDateString('vi-VN');
}

function sectionBadge(code){
 const s=sec(code);
 if(s)return `${s.id} · ${s.short}`;
 return code||'';
}

function getMemberList(){
 return Object.entries(members||{})
  .filter(([,m])=>m&&typeof m==='object')
  .map(([id,m])=>({id,name:String(m.name||'Thành viên'),section:String(m.section||''),online:m.online===true,lastSeen:Number(m.lastSeen)||0}))
  .sort((a,b)=>(b.online-a.online)||(b.lastSeen-a.lastSeen));
}

let current=sec(location.hash.slice(1))?.id||local.last,view='section',filter='all',opened=new Set(),practice=null,query='',undo=0,nextImport=null,toastTimer,editItem;

function all(){
 const sh=shared();
 const orig=BANK.items.map(x=>{
  const ov=sh.edits['q_'+x.id]||{};
  const pr=local.progress[x.id]||{};
  const edited=!!(ov.q!==undefined||ov.a!==undefined||ov.s!==undefined);
  return {...x,...ov,...pr,id:x.id,edited};
 });
 const addedList=Object.values(sh.added||{})
  .filter(x=>x&&typeof x==='object'&&x.id&&sec(x.s)&&typeof x.q==='string'&&typeof x.a==='string')
  .sort((a,b)=>(a.createdAt||a.id)-(b.createdAt||b.id))
  .map(x=>({...x,...(local.progress[x.id]||{}),id:Number(x.id),mine:true}));
 return [...orig,...addedList];
}
const active=()=>all().filter(q=>!q.removed);

function persistLocal(){
 try{localStorage.setItem(KEY,JSON.stringify(local));badStore=false}
 catch{badStore=true}
 if(badStore)notify('Không thể lưu cục bộ trên trình duyệt này.');
}

function setProgress(id,props){
 local.progress[id]={...local.progress[id],...props};
 persistLocal();
}

async function saveQuestionNew(item){
 const sh=shared();
 sh.added['q_'+item.id]=item;
 lastLocalWriteAt=Date.now();
 if(usingCloud()){
  try{await Sync.saveAdded(item)}
  catch(e){notify('Lưu cục bộ tạm thời, chưa đẩy được lên nhóm: '+(e?.message||'lỗi mạng'))}
 }else persistLocal();
}

async function saveQuestionPatch(id,props){
 const sh=shared();
 const key='q_'+id;
 const patch={...props,updatedBy:authorName(),updatedAt:Date.now()};
 lastLocalWriteAt=Date.now();
 if(isOriginal(id)){
  sh.edits[key]={...(sh.edits[key]||{}),id,...patch};
  if(usingCloud()){
   try{await Sync.patchOriginal(id,{id,...patch})}
   catch(e){notify('Chưa đồng bộ được chỉnh sửa: '+(e?.message||'lỗi mạng'))}
  }else persistLocal();
 }else{
  sh.added[key]={...(sh.added[key]||{}),...patch};
  if(usingCloud()){
   try{await Sync.patchAdded(id,patch)}
   catch(e){notify('Chưa đồng bộ được chỉnh sửa: '+(e?.message||'lỗi mạng'))}
  }else persistLocal();
 }
}

async function resetOriginalQuestion(id){
 const sh=shared();
 delete sh.edits['q_'+id];
 lastLocalWriteAt=Date.now();
 if(usingCloud()){
  try{await Sync.resetOriginal(id)}
  catch(e){notify('Chưa khôi phục được trên nhóm: '+(e?.message||'lỗi mạng'))}
 }else persistLocal();
}

function notify(t,restore=false){
 const bar=$('toast');clearTimeout(toastTimer);
 bar.innerHTML=esc(t)+(restore?btn('undo','Hoàn tác',''):'');
 bar.classList.add('show');toastTimer=setTimeout(()=>bar.classList.remove('show'),4500);
}
const option=(v,t,on)=>`<option value="${v}" ${on?'selected':''}>${esc(t)}</option>`;
const sectionOptions=id=>BANK.sections.map(x=>option(x.id,x.id+'  '+x.short,x.id===id)).join('');
const part=s=>String(s).startsWith('1')?'DC–DC':'DC–AC';
function matches(q,s){const txt=norm(`câu ${q.id} ${q.q} ${q.a} ${q.by||''} ${sec(q.s).title} ${part(q.s)}`);return norm(s).split(' ').every(w=>txt.includes(w))}
function visible(){
 let list=view==='trash'?all().filter(q=>q.removed):active();
 if(query)list=list.filter(q=>matches(q,query));
 else if(view==='section')list=list.filter(q=>q.s===current);
 else if(view==='stars')list=list.filter(q=>q.star);
 else if(view==='mine')list=list.filter(q=>q.mine);
 if(filter==='new')list=list.filter(q=>!q.done);
 if(filter==='done')list=list.filter(q=>q.done);
 return list;
}

function renderSyncBox(){
 const labels={
  online:'Đã đồng bộ nhóm',
  connecting:'Đang kết nối nhóm…',
  offline:'Đang ngoại tuyến',
  error:syncStatus.error||'Lỗi đồng bộ',
  local:Sync.isConfigured()?'Chưa vào phòng nhóm':'Chế độ máy cá nhân'
 };
 const who=local.profile.name.trim();
 const room=local.profile.room.trim();
 const sub=usingCloud()
  ?(who?`${who} · phòng ${room}`:`Phòng ${room}`)
  :(Sync.isConfigured()?'Bấm để nhập tên & mã phòng':'Bấm để cấu hình phòng nhóm');
 let html=`<button type="button" class="syncpill" data-action="room" title="Cài đặt tên & phòng nhóm">
  <span class="dot ${esc(syncStatus.state)}"></span>
  <span class="synctext"><strong>${esc(labels[syncStatus.state]||labels.local)}</strong><small>${esc(sub)}</small></span>
  ${icon('users')}
 </button>`;
 if(usingCloud()){
  const list=getMemberList();
  const onlineCt=list.filter(m=>m.online).length;
  const text=presenceErr
   ?'Thành viên · cần cập nhật Rules'
   :`${onlineCt} đang online · ${list.length} thành viên`;
  html+=`<button type="button" class="memberspill" data-action="members" title="Xem những ai đã vào phòng này">
   <span class="dot ${onlineCt>0?'online':''}"></span>
   <span>${esc(text)}</span>
  </button>`;
 }
 $('syncbox').innerHTML=html;
}

function membersDialog(){
 const list=getMemberList();
 const note=presenceErr==='PERMISSION_DENIED'
  ?`<p class="small warnbox">Chưa cấp quyền ghi <code>presence</code> trong Firebase Rules. Xem mục cập nhật Rules trong <code>SETUP.md</code> rồi bấm <strong>Publish</strong> là sẽ hiện danh sách online &amp; đã ghé phòng.</p>`
  :(presenceErr?`<p class="small warnbox">${esc(presenceErr)}</p>`:'');
 const rows=list.length
  ?`<div class="memberlist">${list.map(m=>{
     const isMe=m.id===local.clientId;
     const initial=(m.name.trim()[0]||'?').toUpperCase();
     const secTxt=sectionBadge(m.section);
     const statusTxt=m.online?'Đang online':'Truy cập '+fmtAgo(m.lastSeen);
     const whereTxt=secTxt?(m.online?` · đang xem ${secTxt}`:` · gần nhất ${secTxt}`):'';
     return `<div class="memberrow">
      <div class="avatar ${m.online?'on':''}">${esc(initial)}</div>
      <div class="membermeta">
       <div class="membername"><strong>${esc(m.name)}</strong>${isMe?'<span class="mebadge">bạn</span>':''}</div>
       <small><span class="inlinedot ${m.online?'online':''}"></span>${esc(statusTxt+whereTxt)}</small>
      </div>
     </div>`;
    }).join('')}</div>`
  :`<p class="small">Chưa ghi nhận thành viên nào trong phòng này.</p>`;
 modal(`Thành viên phòng ${local.profile.room}`,`
  ${note}
  <p class="small">Hiển thị những người đã vào phòng <strong>${esc(local.profile.room)}</strong> (mỗi trình duyệt được tính là 1 thiết bị).</p>
  ${rows}
  <div class="buttons">
   ${btn('copyinvite','Sao chép link mời','light','share')}
   ${btn('close','Đóng','outline')}
  </div>`,'members');
}

function renderNav(){
 renderSyncBox();
 const total=active(),learn=total.filter(q=>q.done).length;
 $('progress').innerHTML=`<div class="spread"><span>Đã thuộc (máy này)</span><span>${learn} / ${total.length} câu</span></div><div class="track"><div style="width:${learn*100/(total.length||1)}%"></div></div>`;
 const nav=(k,name,ct,ic)=>`<button data-action="${k}" class="${!query&&view===k?'on':''}">${icon(ic)}<span>${name}</span><span class="ncount">${ct}</span></button>`;
 $('nav').innerHTML=nav('all','Tất cả câu hỏi',total.length,'book')+nav('stars','Đã lưu',total.filter(q=>q.star).length,'mark')+nav('mine','Nhóm đã thêm',total.filter(q=>q.mine).length,'pen')+
 [0,1].map(i=>`<div class="mnav">${['DC–DC','DC–AC'][i]}</div>`+BANK.sections.filter(x=>x.part===i).map(x=>`<button data-action="section" data-value="${x.id}" class="${!query&&view==='section'&&x.id===current?'on':''}"><span class="num">${x.id}</span><span>${x.short}</span><span class="ncount">${total.filter(q=>q.s===x.id).length}</span></button>`).join('')).join('');
}
function renderIntro(){
 const sel=sec(current), scoped=view==='section'&&!query, list=visible();
 const title=query?'Kết quả tìm kiếm':scoped?sel.title:{all:'Tất cả câu hỏi',stars:'Câu hỏi đã lưu',mine:'Câu hỏi nhóm đã thêm',trash:'Thùng rác chung'}[view];
 const top=scoped?`<span>${part(current)}</span><em>Mạch ${current}</em>`:'<span>EE2021</span><em>Điện tử công suất</em>';
 $('intro').innerHTML=`<div><div class="kicker">${top}</div><h1>${esc(title)}</h1>
 <div class="info"><span>${icon('book')}${list.length} câu hỏi</span>${view==='trash'?'<span>Có thể khôi phục từng câu cho cả nhóm</span>':`<span>${icon('check')}${list.filter(q=>q.done).length} đã thuộc</span>`}</div></div>`+(scoped?`<button class="scheme" data-action="zoom" data-value="${current}" aria-label="Phóng to sơ đồ mạch"><span class="spread">Sơ đồ mạch ${icon('zoom')}</span><img src="schemes/${sel.fig}.svg" alt="${sel.short}"></button>`:'');
}
function renderControls(){
 const showAll=visible().length>0&&visible().every(q=>opened.has(q.id));
 $('controls').innerHTML=view==='trash'?`<div class="tabs">${btn('all','Về bộ câu hỏi','','book')}</div>`:
 `<div class="tabs">${btn('list','Danh sách',practice?'':'on','list')}${btn('practice','Tự luyện',practice?'on':'','quiz')}</div><div class="filters">`+
 (!practice?`${btn('expand',showAll?'Ẩn đáp án':'Hiện tất cả đáp án','',showAll?'up':'down')}<select id="filter" aria-label="Lọc theo mức độ">${option('all','Tất cả',filter==='all')}${option('new','Chưa thuộc',filter==='new')}${option('done','Đã thuộc',filter==='done')}</select>`:`${btn('reshuffle','Trộn lại câu','','restore')}`)+'</div>';
}
const tableOf=q=>!q.table||!BANK.tables[q.table]?'':`<div class="tablewrap"><table>${BANK.tables[q.table].rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${rich(c)}</td>`:`<th>${rich(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;

function card(q){
 const open=opened.has(q.id),trash=view==='trash', single=!!practice;
 const label=q.mine?'Câu tự thêm':'Câu '+String(q.id).padStart(2,'0');
 const authorBadge=q.mine&&q.by
  ?`<span class="author">bởi ${esc(q.by)}</span>`
  :(q.edited&&q.updatedBy?`<span class="author">đã sửa · ${esc(q.updatedBy)}</span>`:'');
 const meta=query||view!=='section'?`<button class="mini" data-action="section" data-value="${q.s}">${sec(q.s).short}</button>`:'';
 return `<article id="q${q.id}" data-id="${q.id}" class="qcard ${open?'open':''}">
 <div class="qhead"><div class="meta"><span class="number">${label}</span>${authorBadge}${meta}</div><div class="tools">
 ${trash?btn('restore','Khôi phục','light','restore'):ico('star','mark',q.star?'Bỏ đánh dấu trang':'Đánh dấu trang',q.star?'starred':'')+ico('edit','edit','Sửa câu hỏi')+ico('remove','bin','Xóa câu hỏi')}
 </div></div>
 <button type="button" class="qtext" data-action="toggle" aria-expanded="${open}">${rich(q.q)}</button>
 ${single?`<textarea class="pad" aria-label="Câu trả lời của bạn" rows="4" placeholder="Viết lập luận của bạn trước khi xem đáp án…">${esc(practice.notes[q.id]||'')}</textarea>`:''}
 ${open?`<div class="answer"><h3>Đáp án</h3>${renderAnswer(q.a)}${tableOf(q)}</div>`:''}
 <div class="qfoot">${btn('toggle',open?'Ẩn đáp án':'Xem đáp án','',open?'up':'down')}${trash?'':btn('done',q.done?'Đã thuộc':'Đánh dấu đã thuộc',q.done?'know done':'know',q.done?'check':'circle')}</div></article>`;
}
function renderQs(){
 const list=visible(),target=$('questions');
 if(!list.length&&!practice){
  const msg=query?'Thử tìm theo tên mạch hoặc từ khóa khác.':filter!=='all'?'Thay đổi bộ lọc để xem thêm câu hỏi.':({stars:'Chọn biểu tượng dấu trang ở câu bạn muốn ôn lại.',mine:'Bấm “Thêm câu hỏi” hoặc dùng Trợ lý AI — câu thêm sẽ tự đồng bộ cho cả nhóm.',trash:'Câu đã xóa của nhóm sẽ xuất hiện ở đây để mọi người khôi phục.'}[view]||'Bạn có thể thêm câu hỏi mới hoặc khôi phục từ thùng rác.');
  target.innerHTML=`<div class="empty"><h2>Chưa có câu hỏi</h2><p>${msg}</p>${btn('all','Xem tất cả','light')}</div>`;return;
 }
 if(!practice){target.innerHTML=list.map(card).join('');return}
 const ps=practice, q=active().find(t=>t.id===ps.ids[ps.index]);
 if(!q){target.innerHTML=`<div class="endcard"><h2>Đã hết lượt luyện</h2><p>Bạn đã đánh dấu thuộc ${active().filter(x=>ps.ids.includes(x.id)&&x.done).length} trong ${ps.ids.length} câu.</p>${btn('list','Về danh sách','light')}</div>`;return}
 target.innerHTML=`<div class="practicehead"><span>Câu ${ps.index+1} / ${ps.ids.length}</span><button class="mini" data-action="zoom" data-value="${q.s}">${icon('zoom')} ${sec(q.s).short}</button></div>`+card(q)+`<div class="practicebuttons"><button class="outline" data-action="prev" ${ps.index===0?'disabled':''}>Câu trước</button>${btn('repeat','Cần ôn lại','outline')}${btn('next',ps.index===ps.ids.length-1?'Kết thúc':'Câu tiếp','primary')}</div>`;
}
function render(){renderNav();renderIntro();renderControls();renderQs()}
function resetView(v='section',id=current,openFirst=true){
 current=sec(id)?id:current;view=v;local.last=current;
 $('seek').value=query='';practice=null;filter='all';opened.clear();
 if(openFirst&&view==='section')opened.add(visible()[0]?.id);
 try{history.replaceState(null,'','#'+current)}catch{}
 document.body.classList.remove('navopen');render();persistLocal();window.scrollTo(0,0);
 if(usingCloud())Sync.updatePresence({name:authorName(),section:currentLabel()});
}
function refreshCard(id){
 if(filter!=='all'&&!practice||view==='stars'){render();return}
 const el=$('q'+id),q=all().find(x=>x.id===id);
 if(el&&q)el.outerHTML=card(q);
 renderNav();renderIntro();renderControls();
}
function startPractice(){
 const ids=visible().map(q=>q.id);if(!ids.length){notify('Chọn danh sách có câu hỏi để tự luyện.');return}
 for(let i=ids.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 opened.clear();practice={ids,index:0,notes:{}};render();$('controls').scrollIntoView({block:'start'});
}
function modal(title,inside,classes=''){
 box.className=classes;box.innerHTML=`<div class="modalhead"><h2 id="dialogtitle">${esc(title)}</h2>${ico('close','x','Đóng')}</div><div class="modalbody">${inside}</div>`;
 if(!box.open)box.showModal();
}

function inviteUrl(){
 const url=new URL(location.href);
 if(local.profile.room.trim())url.searchParams.set('room',local.profile.room.trim());
 return url.toString();
}

function roomDialog(){
 const configured=Sync.isConfigured();
 modal('Phòng học nhóm (4 người)',`
  ${configured
   ?'<p class="small">Nhập <strong>tên hiển thị</strong> và <strong>mã phòng chung</strong> giống nhau cho cả 4 bạn. Kho câu hỏi sẽ tự đồng bộ tức thì; tiến độ Đã thuộc &amp; Đã lưu vẫn giữ riêng trên máy mỗi người.</p>'
   :'<p class="small">Chưa điền cấu hình Firebase trong <code>firebase-config.js</code> nên web đang lưu trên máy cá nhân. Xem file <code>SETUP.md</code> (~5 phút) để bật đồng bộ nhóm 4 người.</p>'}
  <form id="roomform">
   <label class="field">Tên hiển thị của bạn<input id="pname" type="text" maxlength="32" required placeholder="Ví dụ: Minh, Lan, Huy…" value="${esc(local.profile.name)}"></label>
   <label class="field">Mã phòng chung<input id="proom" type="text" maxlength="48" ${configured?'required':''} placeholder="Ví dụ: ee2021-nhom4-bip" value="${esc(local.profile.room)}"></label>
   <div class="buttons">
    ${usingCloud()?btn('copyinvite','Sao chép link mời','light','share'):''}
    ${btn('close','Để sau','outline')}
    <button class="primary">Lưu &amp; kết nối</button>
   </div>
  </form>`);
 $('roomform').onsubmit=e=>{
  e.preventDefault();
  local.profile.name=$('pname').value.trim();
  local.profile.room=$('proom').value.trim();
  persistLocal();
  box.close();
  connectRoom();
  render();
  notify(usingCloud()?'Đã kết nối phòng '+local.profile.room:'Đã lưu tên hiển thị.');
 };
 $('pname').focus();
}

function edit(q=null){
 editItem=q||{s:current,q:'',a:''};
 const canResetOrig=!!(editItem.id&&isOriginal(editItem.id)&&editItem.edited);
 const syncNote=usingCloud()
  ?`Thay đổi sẽ đồng bộ ngay cho cả nhóm (ghi tên: ${esc(authorName())}).`
  :'Đang ở chế độ máy cá nhân — thay đổi lưu trong trình duyệt này.';
 modal(q?.id?'Chỉnh sửa câu hỏi':'Thêm câu hỏi',`<form id="editform"><label class="field">Mạch<select id="sec">${sectionOptions(editItem.s)}</select></label>
 <label class="field">Câu hỏi<textarea id="newq" rows="3" required maxlength="1400" placeholder="Nhập câu hỏi tự luận…">${esc(editItem.q)}</textarea></label>
 <label class="field">Đáp án<textarea id="newa" rows="6" maxlength="6500" required placeholder="Giải thích bằng lập luận…">${esc(editItem.a)}</textarea></label>
 <p class="small">Hỗ trợ công thức LaTeX (<code>\[...\]</code>, <code>\(...\)</code>, <code>$...$</code>) hoặc <code>U[o]</code>. ${editItem.table?'Bảng trạng thái đi kèm được giữ nguyên. ':''}${syncNote}</p>
 <div class="buttons">
  ${canResetOrig?btn('resetorig','Khôi phục bản gốc','outline','restore'):''}
  ${btn('close','Hủy','outline')}
  <button class="primary">Lưu câu hỏi</button>
 </div></form>`);
 $('editform').onsubmit=async e=>{
  e.preventDefault();
  const props={s:$('sec').value,q:$('newq').value.trim(),a:$('newa').value.trim()};
  if(!props.q||!props.a||!sec(props.s)){$('newq').value=props.q;$('newa').value=props.a;$('editform').reportValidity();return}
  const id=editItem.id||safeid();
  if(editItem.id){
   await saveQuestionPatch(id,props);
  }else{
   await saveQuestionNew({...props,id,by:authorName(),createdAt:Date.now(),removed:false});
  }
  box.close();if(chat.open)chat.close();
  resetView('section',props.s,false);opened.add(id);render();$('q'+id)?.scrollIntoView({block:'center'});
  notify(usingCloud()?'Đã lưu & đồng bộ cho cả nhóm':'Đã lưu câu hỏi');
 };
 $('newq').focus();
}

function dataDialog(){
 const cloud=usingCloud();
 modal('Chia sẻ và dữ liệu',`
  <p>${cloud
   ?`Đang đồng bộ realtime qua phòng <strong>${esc(local.profile.room)}</strong>. Mọi câu thêm/sửa/xóa đều tự cập nhật cho cả 4 máy; tiến độ Đã thuộc &amp; Đã lưu giữ riêng từng máy.`
   :'Web đang chạy ở chế độ máy cá nhân. Cài phòng nhóm để 4 người tự đồng bộ câu hỏi.'}</p>
  <div class="row">${btn('room','Cài đặt phòng nhóm','light','users')}${btn('copyinvite',cloud?'Sao chép link mời phòng':'Sao chép liên kết','outline','share')}</div>
  <h3>Sao lưu &amp; Nhập hàng loạt (JSON)</h3>
  <p class="small">Xuất toàn bộ câu hỏi hiện tại (gồm cả câu nhóm đã thêm/sửa, không gồm tiến độ cá nhân). Khi nhập từ tệp JSON, các câu mới sẽ tự động đồng bộ lên phòng chung cho cả nhóm.</p>
  <div class="row">${btn('export','Xuất bộ câu hỏi','outline','file')}${btn('import','Nhập từ JSON','outline','folder')}</div>
  <p class="mt small">Để tạo bản in hoặc PDF, chọn danh sách cần in, bấm “Hiện tất cả đáp án” rồi nhấn Ctrl+P.</p>`);
}

function exportSet(){
 const items=active().map(({s,q,a,table})=>table?{s,q,a,table}:{s,q,a});
 const f=new Blob([JSON.stringify({course:'EE2021',items},null,2)],{type:'application/json'});
 const link=document.createElement('a');link.href=URL.createObjectURL(f);link.download='EE2021_bo_cau_hoi.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);
}

function parseList(input,defsec){
 let a;try{a=JSON.parse(input.replace(/^```(?:json)?\s*/,'').replace(/\s*```$/,'').trim())}catch{return []}
 const list=Array.isArray(a)?a:Array.isArray(a?.items)?a.items:[a];
 const out=[];
 for(const r of list.slice(0,900)){
  if(!r||typeof r.q!=='string'||typeof r.a!=='string')continue;
  const s=sec(r.s)?r.s:defsec;
  if(r.q.trim()&&r.a.trim()&&r.q.length<=1400&&r.a.length<=6500&&sec(s)){
   const x={s,q:r.q.trim(),a:r.a.trim()};
   if(typeof r.table==='string'&&Object.hasOwn(BANK.tables,r.table))x.table=r.table;
   out.push(x);
  }
 }
 return out;
}

$('loadfile').onchange=async()=>{
 const file=$('loadfile').files[0];$('loadfile').value='';if(!file)return;
 if(file.size>3000000){modal('Tệp quá lớn','<p>Chọn tệp JSON nhỏ hơn 3 MB.</p>');return}
 const data=parseList(await file.text(),null);if(!data.length){modal('Chưa thể nhập','<p>Chọn tệp JSON hợp lệ của bộ câu hỏi EE2021.</p>');return}
 const known=new Set(active().map(q=>q.s+q.q+q.a));
 nextImport=data.filter(q=>{const key=q.s+q.q+q.a;if(known.has(key))return false;known.add(key);return true});
 modal('Nhập bộ câu hỏi',`<p>${data.length} câu hợp lệ. Có <strong>${nextImport.length} câu mới</strong>. Các câu đang có được giữ nguyên${usingCloud()?' và câu mới sẽ đồng bộ lên phòng nhóm':''}.</p><div class="buttons">${btn('close','Đóng')}${nextImport.length?btn('merge','Thêm câu mới','primary'):''}</div>`);
};

$('seek').oninput=e=>{
 query=e.target.value.trim();filter='all';practice=null;opened.clear();if(view==='trash')view='all';render();window.scrollTo(0,0);
};
$('questions').addEventListener('input',e=>{if(practice&&e.target.matches('.pad'))practice.notes[e.target.closest('article').dataset.id]=e.target.value});
document.addEventListener('change',e=>{if(e.target.id==='filter'){filter=e.target.value;opened.clear();render()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.body.classList.remove('navopen');
 if(e.key==='/'&&!box.open&&!chat.open&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();$('seek').focus()}
});
for(const dlg of [box,chat])dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});

document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const act=b.dataset.action,v=b.dataset.value,id=Number(b.closest('[data-id]')?.dataset.id),q=id&&all().find(t=>t.id===id);
 switch(act){
  case 'nav':document.body.classList.add('navopen');break;
  case 'navclose':document.body.classList.remove('navopen');break;
  case 'room':document.body.classList.remove('navopen');roomDialog();break;
  case 'members':document.body.classList.remove('navopen');membersDialog();break;
  case 'all':case 'stars':case 'mine':case 'trash':resetView(act);break;
  case 'section':resetView('section',v);break;
  case 'toggle':if(opened.has(id))opened.delete(id);else opened.add(id);refreshCard(id);if(!opened.has(id)&&$('q'+id)?.getBoundingClientRect().top<65)$('q'+id).scrollIntoView({block:'start'});break;
  case 'star':setProgress(id,{star:!q.star});refreshCard(id);break;
  case 'done':setProgress(id,{done:!q.done});refreshCard(id);break;
  case 'expand':if(visible().every(x=>opened.has(x.id)))opened.clear();else opened=new Set(visible().map(x=>x.id));renderControls();renderQs();break;
  case 'practice':case 'reshuffle':startPractice();break;
  case 'list':practice=null;opened.clear();render();break;
  case 'prev':case 'repeat':case 'next':if(act==='repeat')setProgress(practice.ids[practice.index],{done:false});practice.index+=act==='prev'?-1:1;opened.clear();render();$('controls').scrollIntoView({block:'start'});break;
  case 'add':edit();break;
  case 'edit':edit(q);break;
  case 'resetorig':if(editItem?.id&&isOriginal(editItem.id)){await resetOriginalQuestion(editItem.id);box.close();render();notify('Đã khôi phục nguyên bản câu '+editItem.id)}break;
  case 'remove':await saveQuestionPatch(id,{removed:true});if(practice)practice.ids.splice(practice.index,1);undo=id;render();notify('Đã chuyển vào thùng rác chung.',true);break;
  case 'undo':case 'restore':await saveQuestionPatch(act==='undo'?undo:id,{removed:false});render();notify('Đã khôi phục câu hỏi.');break;
  case 'close':box.close();break;
  case 'zoom':modal(sec(v).title,`<img src="schemes/${sec(v).fig}.svg" alt="${sec(v).short}"><p class="mt small">P và N là hai cực dương và âm của nguồn U. Ký hiệu S chỉ khóa, D chỉ diode. Trong công thức, D đứng riêng là tỉ số đóng.</p>`,'zoom');break;
  case 'data':document.body.classList.remove('navopen');dataDialog();break;
  case 'copyinvite':{
   const link=inviteUrl();
   try{await navigator.clipboard.writeText(link);b.textContent='Đã sao chép'}
   catch{modal('Liên kết phòng học',`<label class="field">Chọn để sao chép<textarea readonly rows="2">${esc(link)}</textarea></label>`);box.querySelector('textarea').select()}
   break;
  }
  case 'export':exportSet();break;
  case 'import':$('loadfile').click();break;
  case 'merge':{
   const base=safeid(), now=Date.now(), by=authorName();
   const items=nextImport.map((item,i)=>({...item,id:base+i,by,createdAt:now+i,removed:false}));
   const sh=shared();
   items.forEach(item=>{sh.added['q_'+item.id]=item});
   lastLocalWriteAt=Date.now();
   if(usingCloud()){
    try{await Sync.saveAddedBatch(items)}
    catch(err){notify('Chưa đẩy được lên phòng nhóm: '+(err?.message||'lỗi mạng'))}
   }else persistLocal();
   nextImport=null;box.close();resetView('mine');notify(`Đã thêm ${items.length} câu mới`+(usingCloud()?' & đồng bộ nhóm.':'.'));
   break;
  }
  case 'assist':openAssistant();break;
  case 'closechat':chat.close();break;
  default:await assistAction(act,b);
 }
});

function connectRoom(){
 remote={added:{},edits:{}};
 members={};
 presenceErr='';
 if(!usingCloud()){
  Sync.disconnect();
  syncStatus={state:'local',error:''};
  renderSyncBox();
  return;
 }
 Sync.connect(local.profile.room,{
  clientId:local.clientId,
  meta:{name:authorName(),section:currentLabel()},
  onData(data,isFirst){
   remote=data;
   const typingPad=document.activeElement?.matches('.pad');
   if(typingPad){
    renderNav();renderIntro();
    if(!isFirst&&Date.now()-lastLocalWriteAt>1500)notify('Nhóm vừa cập nhật kho câu hỏi.');
    return;
   }
   render();
   if(!isFirst&&Date.now()-lastLocalWriteAt>1500)notify('Kho câu hỏi vừa được đồng bộ từ nhóm.');
  },
  onStatus(state,error){
   syncStatus={state,error};
   renderSyncBox();
  },
  onPresence(map,err){
   if(err){presenceErr=err}else{presenceErr='';members=map||{}}
   renderSyncBox();
   if(box.open&&box.classList.contains('members'))membersDialog();
  }
 });
}

connectRoom();
resetView('section',current);
$('sidenav').querySelector('.on')?.scrollIntoView({block:'nearest'});
if(Sync.isConfigured()&&(!local.profile.room.trim()||!local.profile.name.trim())){
 roomDialog();
}

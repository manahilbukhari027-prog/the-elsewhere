const $=s=>document.querySelector(s);
$('#year').textContent=new Date().getFullYear();
$('#menu').onclick=()=>$('#nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
$('#close').onclick=()=>$('#modal').classList.remove('open');
const db=supabase.createClient('https://zqoqffucxhuebsbbbsgb.supabase.co','sb_publishable_OtVTrnoECfsT5AnISUeQxA_n8ZKWtdC');
let user=null,feed=[],editing=null,writer=null;
const el=(tag,text,parent,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(parent)parent.append(e);return e};
const btn=(text,parent,fn)=>{const b=el('button',text,parent,'text-link');b.onclick=fn;return b};
const say=t=>{$('#msg').textContent=t;$('#msg').scrollIntoView({block:'center'})};
const ok=r=>{if(r.error){say(r.error.message);return false}return true};
function read(p){$('#modalTitle').textContent=p.title;const b=$('#modalBody');b.textContent=p.body+'\n\n— '+p.author_name+'\n';
 btn('Report',b,async()=>{if(!user){b.append(' Please sign in to report.');return}const box=el('textarea','',b);btn('Send report',b,async e=>{const r=await db.from('reports').insert({post_id:p.id,reason:box.value.trim()});el('p',r.error?'Could not send. Write a few words; each piece can be reported once.':'Report sent.',b)})});
 $('#modal').classList.add('open')}
function draw(){const lang=$('.f').value;for(const kind of ['library','journal']){const box=$('#'+kind+'List');box.textContent='';const list=feed.filter(p=>p.kind===kind&&(!lang||p.language===lang)&&(!writer||p.author_id===writer.id));
 if(!list.length)el('p','Nothing here yet.',box);list.forEach(p=>{const c=el('article','',box,'note');el('span',p.category+' · '+p.language,c,'num');el('h3',p.title,c);el('p','by '+p.author_name,c);btn('READ →',c,()=>read(p))})}
 const w=$('.who');w.textContent='';if(writer){el('b',writer.pen_name,w);el('br','',w);w.append(writer.bio,' ');btn('Show all writers',w,()=>{writer=null;draw()})}}
$('.f').onchange=draw;
async function load(){const f=await db.from('feed').select('*').order('created_at',{ascending:false}).limit(200);const w=await db.from('profiles').select('id,pen_name,bio').order('created_at').limit(200);
 if(f.error||w.error){$('#libraryList').textContent='Could not load. Please try again later.';return}feed=f.data;const box=$('#writerList');box.textContent='';
 w.data.forEach(a=>{const c=el('article','',box,'note');el('h3',a.pen_name,c);el('p',a.bio,c);btn('VIEW WORK →',c,()=>{writer=a;draw();$('#library').scrollIntoView()})});draw()}
const F=['title','kind','category','language','body'];
function clear(){editing=null;F.forEach(f=>{if(f==='title'||f==='body')$('#'+f).value=''});$('#anonymous').checked=false}
async function mine(){const r=await db.from('posts').select('*').order('updated_at',{ascending:false});if(!ok(r))return;const box=$('#mine');box.textContent='';
 r.data.forEach(p=>{const row=el('p',p.title+' · '+p.status+' ',box);btn('Edit',row,()=>{editing=p.id;F.forEach(f=>$('#'+f).value=p[f]);$('#anonymous').checked=p.anonymous;$('#title').scrollIntoView()});row.append(' ');
 const d=btn('Delete',row,async()=>{if(d.textContent==='Delete'){d.textContent='Tap again to delete';return}if(ok(await db.from('posts').delete().eq('id',p.id))){if(editing===p.id)clear();mine();load()}})})}
async function save(status){const o={status,anonymous:$('#anonymous').checked};F.forEach(f=>o[f]=$('#'+f).value.trim());if(!o.title||!o.body){say('Add a title and some writing.');return}
 const r=await(editing?db.from('posts').update(o).eq('id',editing):db.from('posts').insert(o)).select('id').single();if(!ok(r))return;editing=r.data.id;say(status==='draft'?'Draft saved.':'Published.');mine();load()}
$('#draft').onclick=()=>save('draft');$('#publish').onclick=()=>save('published');$('#fresh').onclick=clear;
async function reports(){const r=await db.from('reports').select('*');const box=$('#reports');box.textContent='';if(r.error||!r.data.length){$('#admin').hidden=true;return}$('#admin').hidden=false;
 r.data.forEach(x=>{const p=feed.find(f=>f.id===x.post_id),row=el('p',(p?p.title:'(not public)')+': '+x.reason+' ',box);if(p){btn('Read',row,()=>read(p));row.append(' ');btn('Hide post',row,async()=>{if(ok(await db.from('hidden_posts').insert({post_id:p.id}))){await load();reports()}})}row.append(' ');btn('Dismiss',row,async()=>{if(ok(await db.from('reports').delete().eq('id',x.id)))reports()})})}
async function session(u){user=u;$('#in').hidden=!u;$('#out').hidden=!!u;if(!u){clear();$('#mine').textContent='';$('#admin').hidden=true;return}
 const r=await db.from('profiles').select('*').eq('id',u.id).single();if(r.data){$('#myName').value=r.data.pen_name;$('#myBio').value=r.data.bio}mine();await load();reports()}
const creds=()=>({email:$('#email').value.trim(),password:$('#pass').value});
$('#login').onclick=async()=>{if(ok(await db.auth.signInWithPassword(creds())))say('Welcome back.')};
$('#signup').onclick=async()=>{const c=creds(),n=$('#pen').value.trim();if(!n||c.password.length<8){say('Add a pen name and a password of 8+ characters.');return}
 const r=await db.auth.signUp({...c,options:{data:{pen_name:n},emailRedirectTo:location.origin+location.pathname}});if(ok(r))say(r.data.session?'Account created.':'Check your email to confirm your account.')};
$('#logout').onclick=()=>db.auth.signOut();
$('#saveProfile').onclick=async()=>{if(ok(await db.from('profiles').update({pen_name:$('#myName').value.trim(),bio:$('#myBio').value.trim()}).eq('id',user.id))){say('Profile saved.');load()}};
let last;db.auth.onAuthStateChange((e,s)=>{const id=s?.user?.id||'';if(id!==last){last=id;setTimeout(()=>session(s?.user||null))}});
load();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');

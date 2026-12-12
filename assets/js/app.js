document.addEventListener('DOMContentLoaded',function(){
var S={user:null,city:'Hyderabad',ride:null,history:[{id:'SR-20418',date:'12 Mar 2025',from:'Latifabad Unit 7',to:'Hyderabad Chowk',fare:420,city:'Hyderabad',status:'Completed'},{id:'SR-20377',date:'08 Mar 2025',from:'Qasimabad',to:'Sindh Univ. Jamshoro',fare:560,city:'Hyderabad',status:'Completed'}]};
var FARES={Hyderabad:{base:120,km:35,min:180},Lahore:{base:150,km:40,min:220},Karachi:{base:160,km:45,min:240}};
var CAPS={Hyderabad:{n:'Ayesha Memon',s:'HDR-4471',r:'4.9',t:'1,204'},Lahore:{n:'Hira Siddiqui',s:'LEA-8823',r:'4.8',t:'2,310'},Karachi:{n:'Sana Baloch',s:'KHI-5092',r:'4.9',t:'1,867'}};
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
var NAV=[['/','Home'],['/book','Book a Ride'],['/how-it-works','How It Works'],['/pricing','Pricing'],['/safety','Safety'],['/cities','Cities'],['/captains','Become a Captain']];
var MORE=[['/about','About'],['/faq','FAQ'],['/contact','Contact'],['/legal','Terms & Privacy']];
function renderNav(){
var h='';NAV.forEach(function(n){h+='<li><a href="#'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a></li>'});
h+='<li class="has-sub"><button class="menu-btn2" aria-haspopup="true" aria-expanded="false" id="moreBtn">More ▾</button><ul class="sub">';
MORE.forEach(function(n){h+='<li><a href="#'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a></li>'});
h+='</ul></li>';
if(S.user){h+='<li><a href="#/account" data-nav="/account">'+esc(S.user.name.split(' ')[0])+' · Account</a></li><li><button class="btn sm sec" data-act="logout">Sign out</button></li>'}
else{h+='<li><a href="#/login" data-nav="/login">Log in</a></li><li><a class="btn sm" href="#/signup">Sign up</a></li>'}
$('#navlist').innerHTML=h;
}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('show')},3200)}
var PROTECTED=['/account','/track'];
function show(path){
if(!path||path.charAt(0)!=='/')path='/';
var el=$('section[data-screen="'+path+'"]');
if(!el){path='/';el=$('section[data-screen="/"]')}
$$('section[data-screen]').forEach(function(s){s.classList.remove('on')});
el.classList.add('on');
$$('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('data-nav')===path)});
$('nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
$$('.has-sub').forEach(function(x){x.classList.remove('open')});
if(path==='/account')renderAccount();
if(path==='/track')renderTrack();
if(path==='/book')renderBook();
$('.sos').classList.toggle('show',path==='/track'&&!!S.ride);
window.scrollTo(0,0);
document.title=el.getAttribute('data-title')+' | SakhiRide';
}
function route(){var h=location.hash.replace(/^#/,'');show(h||'/')}
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a[href^="#/"]');
if(a){e.preventDefault();var p=a.getAttribute('href').slice(1);try{history.replaceState(null,'','#'+p)}catch(x){}show(p);return}
var b=e.target.closest&&e.target.closest('[data-act]');
if(b){act(b.getAttribute('data-act'),b,e)}
var m=e.target.closest&&e.target.closest('#moreBtn');
if(m){var p2=m.parentNode;p2.classList.toggle('open');m.setAttribute('aria-expanded',p2.classList.contains('open'));return}
if(!e.target.closest('.has-sub'))$$('.has-sub').forEach(function(x){x.classList.remove('open')});
var q=e.target.closest&&e.target.closest('.acc>button');
if(q)q.parentNode.classList.toggle('open');
var tb=e.target.closest&&e.target.closest('.tabs button');
if(tb){var g=tb.parentNode;$$('button',g).forEach(function(x){x.classList.remove('on')});tb.classList.add('on');var sc=g.parentNode;$$('.panel',sc).forEach(function(p){p.classList.toggle('on',p.id===tb.getAttribute('data-p'))})}
var st=e.target.closest&&e.target.closest('.stars button');
if(st){var v=+st.getAttribute('data-v');$$('.stars button').forEach(function(x){x.classList.toggle('on',+x.getAttribute('data-v')<=v)});S.rating=v}
});
window.addEventListener('hashchange',route);
function act(a,b,e){
if(a==='menu'){var n=$('nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)}
if(a==='logout'){S.user=null;S.ride=null;renderNav();toast('You have been signed out.');location.hash='#/';show('/')}
if(a==='sos'){$('#sosModal').classList.remove('hide')}
if(a==='sosclose'){$('#sosModal').classList.add('hide')}
if(a==='soscall'){$('#sosModal').classList.add('hide');toast('Alert sent to SakhiRide Safety Team and your emergency contact (sample).')}
if(a==='share'){toast('Trip link copied — shared with your emergency contact (sample).')}
if(a==='endride'){endRide()}
if(a==='cancel'){S.ride=null;toast('Ride cancelled.');go('/book')}
if(a==='rate'){if(!S.rating){toast('Please choose a star rating first.');return}toast('Thank you! You rated '+S.rating+' stars.');S.rating=0;S.ride=null;go('/account')}
if(a==='simulate'){advance()}
}
function go(p){try{history.replaceState(null,'','#'+p)}catch(x){}show(p)}
function dist(a,b){var s=(a+b).length;return 3+((s*7)%90)/10}
function calcFare(city,from,to){var f=FARES[city],d=dist(from,to);return{km:d,fare:Math.max(f.min,Math.round((f.base+f.km*d)/10)*10)}}
function renderBook(){
var warn=$('#bookWarn');
if(!S.user){warn.className='banner';warn.innerHTML='<span>Sign in with a verified account to confirm a ride. You can still preview fares below.</span> <a href="#/login">Log in</a>'}
else if(S.user.ver!=='verified'){warn.className='banner';warn.innerHTML='<span>Your verification is <b>pending</b>. Confirm is enabled in this demo — in the live service rides open once a reviewer approves you.</span>'}
else{warn.className='banner ok';warn.innerHTML='<span>Verified woman rider ✓ — you are ready to ride.</span>'}
$('#bk-city').value=S.city;updateFare();
}
function updateFare(){
var c=$('#bk-city').value,f=$('#bk-from').value,t=$('#bk-to').value;
if(f.length<2||t.length<2){$('#fareAmt').textContent='PKR —';$('#fareNote').textContent='Enter pickup and drop-off to see your fare.';return}
var r=calcFare(c,f,t);$('#fareAmt').textContent='PKR '+r.fare;$('#fareNote').textContent='Approx. '+r.km.toFixed(1)+' km · fixed per-ride fare, shown before you confirm.';
}
function renderAccount(){
var u=S.user,box=$('#accBox');
if(!u){box.innerHTML='<div class="card"><h2>Please sign in</h2><p>Sign in to see your profile, verification status and ride history.</p><p style="margin-top:16px"><a class="btn" href="#/login">Log in</a> <a class="btn sec" href="#/signup">Create account</a></p></div>';return}
var vb=u.ver==='verified'?'<span class="pill">✓ Verified woman</span>':u.ver==='rejected'?'<span class="pill rej">Rejected</span>':'<span class="pill pend">Pending review</span>';
var h='<div class="grid g3"><div class="card"><div class="avatar">'+esc(u.name.charAt(0))+'</div><h3 style="margin-top:12px">'+esc(u.name)+'</h3><p>'+esc(u.role==='captain'?'Captain':'Rider')+' · '+esc(u.city)+'</p><p>'+esc(u.phone||'')+'</p><p style="margin-top:10px">'+vb+'</p></div>';
h+='<div class="card" style="grid-column:span 2"><h3>Verification status</h3><p>'+(u.ver==='verified'?'Your CNIC and selfie have been checked by our verification team. You are cleared for women-only rides.':'Your CNIC and live selfie are with our verification team. Reviews usually complete within 48 hours (sample).')+'</p>';
if(u.ver!=='verified')h+='<p style="margin-top:14px"><button class="btn sm" data-act-v="1" id="demoApprove">Demo: mark as approved</button></p>';
h+='<div style="margin-top:16px"><h3>Emergency contact</h3><p>'+esc(u.ec||'Not set')+'</p></div></div></div>';
h+='<h2 style="margin-top:36px">Ride history</h2>';
if(!S.history.length)h+='<div class="card"><p>No rides yet. Your completed rides will appear here.</p></div>';
else{h+='<div class="card"><ul class="hist">';S.history.forEach(function(r){h+='<li><div><strong>'+esc(r.from)+' → '+esc(r.to)+'</strong><br><span style="color:var(--mut);font-size:.86rem">'+esc(r.id)+' · '+esc(r.date)+' · '+esc(r.city)+'</span></div><div style="text-align:right"><strong>PKR '+r.fare+'</strong><br><span class="pill">'+esc(r.status)+'</span></div></li>'});h+='</ul></div>'}
box.innerHTML=h;
var d=$('#demoApprove');if(d)d.addEventListener('click',function(){S.user.ver='verified';toast('Verification approved (demo).');renderAccount()});
}
var steps=['Requested','Captain matched','Arriving','On the ride'];
function renderTrack(){
var box=$('#trackBox');
if(!S.ride){box.innerHTML='<div class="card"><h2>No active ride</h2><p>Book a ride to see live status, your captain and the emergency action here.</p><p style="margin-top:16px"><a class="btn" href="#/book">Book a Ride</a></p></div>';return}
var r=S.ride,c=CAPS[r.city];
var sb='<div class="statusbar" role="list">';steps.forEach(function(s,i){sb+='<div role="listitem" class="'+(i<=r.step?'on':'')+'">'+s+'</div>'});sb+='</div>';
var h='<div class="grid g2"><div><div class="card"><span class="pill rose">'+esc(r.id)+'</span><h2 style="margin-top:10px">'+(r.step<3?(r.step===2?'Your captain is arriving':'Finding your captain…'):'You are on your ride')+'</h2>'+sb;
h+='<p><strong>From:</strong> '+esc(r.from)+'</p><p><strong>To:</strong> '+esc(r.to)+'</p><p><strong>Fare:</strong> PKR '+r.fare+' (pay the captain at the end of the ride)</p>';
if(r.step<3)h+='<p style="margin-top:12px"><button class="btn sm sec" data-act="simulate">Demo: advance ride</button> <button class="btn sm sec" data-act="cancel">Cancel ride</button></p>';
else h+='<p style="margin-top:12px"><button class="btn sm" data-act="endride">Arrived — end ride</button></p>';
h+='</div><div class="card" style="margin-top:20px"><h3>Safety tools</h3><p>One tap alerts our safety team and your emergency contact.</p><p style="margin-top:12px"><button class="btn danger sm" data-act="sos">Emergency</button> <button class="btn sec sm" data-act="share">Share trip</button></p></div></div>';
h+='<div class="card"><h3>Your captain</h3>';
if(r.step>=1){h+='<div style="display:flex;gap:16px;align-items:center;margin:14px 0"><div class="avatar">'+c.n.charAt(0)+'</div><div><strong style="font-size:1.1rem">'+c.n+'</strong><br><span class="pill">✓ Verified woman captain</span></div></div><p>Scooty: <strong>'+c.s+'</strong> · Rating ★ '+c.r+' · '+c.t+' rides</p><iframe class="map" style="margin-top:16px;height:240px" loading="lazy" title="Map of ride area in '+r.city+'" src="https://maps.google.com/maps?q='+encodeURIComponent(r.from+', '+r.city+', Pakistan')+'&output=embed"></iframe>'}
else h+='<p style="margin-top:12px">Matching you with the nearest verified woman captain…</p>';
h+='</div></div>';
box.innerHTML=h;$('.sos').classList.add('show');
}
function advance(){if(S.ride&&S.ride.step<3){S.ride.step++;renderTrack()}}
function endRide(){
var r=S.ride;S.history.unshift({id:r.id,date:'Today',from:r.from,to:r.to,fare:r.fare,city:r.city,status:'Completed'});
$('#trackBox').innerHTML='<div class="card" style="max-width:520px"><h2>Ride complete</h2><p>You arrived safely. How was your ride with '+CAPS[r.city].n+'?</p><div class="stars" style="margin:14px 0" aria-label="Rating">'+[1,2,3,4,5].map(function(i){return '<button type="button" data-v="'+i+'" aria-label="'+i+' stars">★</button>'}).join('')+'</div><div class="f"><label for="rc">Comment (optional)</label><textarea id="rc"></textarea></div><button class="btn" data-act="rate">Submit rating</button></div>';
$('.sos').classList.remove('show');S.rating=0;
}
/* forms */
function validate(f){
var ok=true;$$('[required]',f).forEach(function(i){
var bad=!i.value.trim()||(i.type==='checkbox'&&!i.checked);
if(bad){ok=false;i.setAttribute('aria-invalid','true');i.style.borderColor='var(--red)'}else{i.removeAttribute('aria-invalid');i.style.borderColor=''}});
if(!ok){toast('Please complete the required fields.');var x=$('[aria-invalid]',f);if(x)x.focus()}
return ok}
document.addEventListener('submit',function(e){
e.preventDefault();var f=e.target,id=f.id;if(!validate(f))return;
function v(n){var i=$('[name="'+n+'"]',f);return i?i.value.trim():''}
if(id==='fBook'){
if(!S.user){toast('Please log in to confirm your ride.');go('/login');return}
var c=v('city'),r=calcFare(c,v('from'),v('to'));
S.ride={id:'SR-'+(20500+Math.floor(Math.random()*400)),city:c,from:v('from'),to:v('to'),fare:r.fare,step:0};
toast('Ride requested — finding a verified woman captain.');go('/track');
setTimeout(function(){if(S.ride&&S.ride.step===0&&$('section[data-screen="/track"]').classList.contains('on')){S.ride.step=1;renderTrack()}},1800);return}
if(id==='fSignup'){
S.user={name:v('name'),phone:v('phone'),email:v('email'),city:v('city'),ec:v('ecn')+' · '+v('ecp'),role:'rider',ver:'pending'};
renderNav();toast('Account created. Documents submitted — verification pending.');go('/account');return}
if(id==='fLogin'){
var role=v('role');S.user={name:role==='captain'?'Hina Raza':'Zainab Khan',phone:'0300 1234567',email:v('email'),city:role==='captain'?'Lahore':'Hyderabad',ec:'Sister — Maryam Khan · 0321 5550142',role:role,ver:'verified'};
renderNav();toast('Welcome back! You are signed in.');go('/account');return}
if(id==='fCaptain'){toast('Application received. Our team will contact you within 48 hours (sample).');f.reset();return}
if(id==='fContact'){toast('Thank you — your message has been recorded. We reply within one working day.');f.reset();return}
if(id==='fReport'){toast('Safety report submitted. Our safety team will respond within 1 hour (sample).');f.reset();return}
});
document.addEventListener('input',function(e){if(e.target.closest&&e.target.closest('#fBook'))updateFare()});
document.addEventListener('change',function(e){if(e.target.id==='bk-city'){S.city=e.target.value}});
/* city selector in cities */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-city]');if(b){S.city=b.getAttribute('data-city');go('/book')}});
renderNav();route();
});

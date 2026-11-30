document.addEventListener('DOMContentLoaded',function(){
var I={
code:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
ai:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
pen:'<path d="M12 20h9"/><path d="M16.5 3.5l4 4L8 20l-5 1 1-5z"/>',
video:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
wrench:'<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 14h.01M15 14h.01"/>',
eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
msg:'<path d="M21 12a8 8 0 01-11.5 7.2L3 21l1.8-6.5A8 8 0 1121 12z"/>',
db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l3 12h11l2-8H6"/>',
heart:'<path d="M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
plane:'<path d="M2 12l20-9-6 18-4-8z"/>',
truck:'<rect x="1" y="6" width="14" height="11"/><path d="M15 10h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
bank:'<path d="M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>',
home:'<path d="M3 11l9-8 9 8v10H3z"/><path d="M9 21v-6h6v6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4.5a3.5 3.5 0 010 7M22 21c0-3-1.5-5-4-5.7"/>',
handshake:'<path d="M2 12l5-5 4 3 4-3 7 6-5 5-3-2-3 2-4-3z"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
pin:'<path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
chev:'<polyline points="6 9 12 15 18 9"/>'
};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'}
function ib(n){return '<div class="icon-box"><svg viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg></div>'}
var P={hero:'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=70',team:'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=70',code:'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=70'};
var S=[
{slug:'web-development',n:'Web Development',ic:'code',d:'Custom web applications and stores built with MERN, Next.js, Shopify, WordPress and WooCommerce, with clean APIs behind them.',b:['Custom web apps with React, Next.js and Node.js','Shopify, WordPress and WooCommerce stores','REST and GraphQL API design and integration','Performance, SEO and accessibility built in','Admin panels and dashboards'],rel:['Vaitour','Bazaar PK','Shop Nudra','Dainely']},
{slug:'ai-integration',n:'AI Integration and Automation',ic:'ai',d:'LLM integrations, agent workflows, RAG systems and chatbots that remove manual work from your operations.',b:['LLM integration into existing products','Agent workflows and process automation','Retrieval-augmented generation on your own documents','Customer-facing and internal chatbots','Evaluation and monitoring of AI output'],rel:['Pick Pack Pro','Daily Cash']},
{slug:'app-development',n:'App Development',ic:'phone',d:'iOS, Android and cross-platform apps designed for smooth day-to-day use and straightforward store release.',b:['Native iOS and Android builds','Cross-platform apps with React Native','Backend and API connection','App store submission support','Updates and maintenance after launch'],rel:['Daily Cash','Karvaan Tours']},
{slug:'digital-marketing',n:'Digital Marketing',ic:'chart',d:'SEO, PPC, social and email campaigns tied to the numbers that matter to your business.',b:['Technical and on-page SEO','Google and Meta paid campaigns','Social media content and management','Email campaigns and automation','Monthly reporting with clear actions'],rel:['Peekaboo','Smithhönig']},
{slug:'business-development',n:'Business Development',ic:'brief',d:'Upwork account handling and B2B client acquisition to help your services reach new buyers.',b:['Upwork profile and proposal management','B2B outreach and lead generation','Positioning and portfolio presentation','Client onboarding support'],rel:['Upwork profiles']},
{slug:'cybersecurity',n:'Cybersecurity',ic:'shield',d:'Audits, penetration testing and monitoring, from SSL and firewalls through to full security reviews.',b:['Security audits and vulnerability scans','Penetration testing with written reports','SSL, firewall and access hardening','Ongoing monitoring and incident response advice'],rel:['Bazaar PK','Shop Nudra']}
];
var MORE=[['UI/UX and Branding','pen','Interface design, design systems and brand identity.'],['Video Editing','video','Promotional and product videos edited for web and social.'],['Enterprise Solutions','building','Larger systems, integrations and internal tools.'],['Maintenance and Support','wrench','Monthly retainer for updates, fixes and monitoring.']];
var AI=[['AI Agents','bot','Autonomous assistants that carry out multi-step tasks such as triage, scheduling and reporting.'],['LLM Integration','msg','Connect language models to your product with prompts, guardrails and cost control.'],['Predictive Analytics','chart','Forecast demand, churn and risk from your own historical data.'],['Computer Vision','eye','Image and video analysis for inspection, counting and recognition.'],['Natural Language Processing','msg','Classification, summarisation and extraction from text at scale.'],['RAG','db','Answers grounded in your own documents, with sources cited.']];
var IND=[['E-commerce and Retail','cart','Product recommendations, demand forecasting and support bots.'],['Healthcare','heart','Appointment automation, document summarisation and triage assistants.'],['Education','cap','Tutoring assistants, content generation and learner analytics.'],['Travel and Hospitality','plane','Itinerary assistants, dynamic pricing and review analysis.'],['Logistics','truck','Route optimisation, shipment prediction and document reading.'],['Finance','bank','Fraud signals, report automation and customer assistants.'],['Real Estate','home','Listing generation, lead scoring and valuation support.'],['Startups and SaaS','brief','Product copilots, onboarding automation and usage analytics.']];
var PORT=[['Vaitour','Web Development','Tour and travel booking presentation site with itineraries and enquiry flow.',P.code],['Bazaar PK','Web Development','Online marketplace storefront with catalogue, search and secure checkout.',P.team],['Shop Nudra','Web Development','Shopify fashion store with custom theme and optimised product pages.',P.hero],['Dainely','Web Development','Daily-deals web platform with clean browsing and a fast catalogue.',P.code],['Peekaboo','Digital Marketing','Brand growth through social content, SEO and paid campaigns.',P.team],['Daily Cash','App Development','Mobile app for tracking everyday income and spending.',P.hero],['Smithhönig','Digital Marketing','Premium honey brand with a refreshed web presence and campaigns.',P.code],['Karvaan Tours','App Development','Group travel experience with a booking-style mobile interface.',P.team],['Pick Pack Pro','AI Integration','Warehouse picking and packing workflow with automation.',P.hero],['Upwork Profiles','Business Development','Managed Upwork profiles winning steady international work.',P.code]];
var ENG=[['Fixed-Price Project','Turnkey','A defined scope, timeline and price. Best for websites and apps with clear requirements.'],['Dedicated Team','Retainer','Developers and designers working only on your product. Best for long-running roadmaps.'],['Hourly Engagement','Flexible','Pay for the hours used. Best for changing scope or short tasks.'],['Monthly Support','Retainer','A fixed monthly block for updates, fixes and monitoring after launch.'],['Consulting','Advisory','Architecture, AI feasibility and security reviews delivered as a report and workshop.']];
var PART=[['White-Label','We build under your brand while you own the client relationship.'],['Subcontracting','Add our team to your delivery when you need extra capacity.'],['Joint Delivery','Run a project together with clearly split responsibilities.'],['Referral Programme','Introduce a client and be rewarded when the project starts.'],['Co-Development','Share the build of a product with agreed ownership and revenue terms.'],['Strategic Alliances','Long-term agreements with agencies and consultancies in other regions.']];
var PROC=[['Discovery and Planning','We listen, review your goals and agree scope, milestones and a plan.'],['Design and Architecture','Wireframes, interface design and technical architecture you approve before coding.'],['Agile Development','Two-week sprints with demos. The first sprint starts within days of sign-off.'],['Launch and Growth','Release, monitoring, and ongoing improvement through SEO, support and new features.']];
var FAQ=[['How fast do you reply?','Within 24 to 48 hours by WhatsApp, email or your preferred channel.'],['Do you sign NDAs?','Yes, on request. Project details and source code stay private.'],['How do you charge?','Fixed-price, dedicated team, hourly, monthly support or consulting. Contact us for a quote.'],['Can you add security to my project?','Yes, from SSL and firewalls to full penetration testing.'],['How do we communicate during a project?','Through a shared chat channel, weekly calls and sprint demos, in the way you prefer.'],['Do you work with clients outside Pakistan?','Yes. We serve clients across the UK, USA, Australia, Europe, the Middle East and Pakistan, fully remote.'],['Who owns the code?','You do, once the project is paid for. We hand over the repository and documentation.'],['Do you offer support after launch?','Yes, through monthly support plans covering updates, fixes and monitoring.']];
var NAV=[['/','Home'],['/services','Services'],['/ai-solutions','AI Solutions'],['/portfolio','Portfolio'],['/process','Process'],['/about','About'],['/contact','Contact']];
var MORENAV=[['/industries','Industries'],['/engagement','Engagement Models'],['/partnerships','Partnerships'],['/faq','FAQ']];
var CARD=function(h){return '<div class="card">'+h+'</div>'};
var WA='https://wa.me/923483510584';
var CTA='<div class="cta"><h2>Ready to start a conversation?</h2><p>Tell us what you need. We will reply within 24 to 48 hours.</p><div class="ctas"><a class="btn light" href="#/contact">Request a quote</a><a class="btn ghost" href="'+WA+'" target="_blank" rel="noopener">Chat on WhatsApp</a></div></div>';
function head(t,p,c){return '<div class="page-head"><div class="wrap"><div class="crumb"><a href="#/">Home</a>'+(c?' / '+c:'')+'</div><h1>'+t+'</h1><p>'+p+'</p></div></div>'}
function sec(id,html){var s=document.createElement('section');s.setAttribute('data-screen',id);s.innerHTML=html;return s}
var main=document.getElementById('main');
var screens=[];
// nav
var nh='';NAV.forEach(function(n){nh+='<li><a href="#'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a></li>'});
nh+='<li class="has-sub"><button class="menu-btn-more" aria-haspopup="true">More ▾</button><div class="sub">';
MORENAV.forEach(function(n){nh+='<a href="#'+n[0]+'" data-nav="'+n[0]+'">'+n[1]+'</a>'});
nh+='</div></li>';
document.getElementById('navlist').innerHTML=nh;
// screens
var svc6=S.map(function(s){return CARD(ib(s.ic)+'<h3>'+s.n+'</h3><p>'+s.d+'</p><a class="more" href="#/services/'+s.slug+'">Learn more →</a>')}).join('');
var home=head('','','');
home='<div class="hero"><div class="wrap hero-grid"><div><h1>Engineering scalable digital solutions and AI innovations.</h1><p>We turn complex business requirements into high-performance web, app and marketing platforms.</p><div class="ctas"><a class="btn light" href="#/contact">Request a quote</a><a class="btn ghost" href="#/portfolio">View our work</a></div></div><img src="'+P.hero+'" alt="Software team collaborating around a laptop in a bright office"></div></div>'+
'<div class="wrap"><div class="stats"><div class="stat"><b>59+</b><span>Projects completed</span></div><div class="stat"><b>5+</b><span>Years of experience</span></div><div class="stat"><b>17+</b><span>Services offered</span></div><div class="stat"><b>4.8/5</b><span>Average client rating</span></div></div></div>'+
'<div class="pad"><div class="wrap"><h2>What we build</h2><p class="lead">Web, AI, apps, marketing and business development from one remote team.</p><div class="grid g3">'+svc6+'</div></div></div>'+
'<div class="pad alt"><div class="wrap"><h2>How we work</h2><p class="lead">A simple four-stage process that keeps you informed at every step.</p><div class="steps">'+PROC.map(function(p){return '<div class="step"><h3>'+p[0]+'</h3><p>'+p[1]+'</p></div>'}).join('')+'</div><p style="margin-top:20px"><a class="btn sec" href="#/process">See the full process</a></p></div></div>'+
'<div class="pad"><div class="wrap"><h2>Our tech stack</h2><div class="chips">'+['Next.js','React.js','Node.js','Tailwind CSS','Shopify','WordPress','WooCommerce','React Native','Google Analytics','OpenAI and LLM APIs'].map(function(t){return '<span class="chip">'+t+'</span>'}).join('')+'</div></div></div>'+
'<div class="pad" style="padding-top:0"><div class="wrap">'+CTA+'</div></div>';
screens.push(sec('/',home));

screens.push(sec('/services',head('Services','Six core service lines plus supporting design, video, enterprise and maintenance work.','Services')+'<div class="pad"><div class="wrap"><div class="grid g3" style="margin-top:0">'+svc6+'</div><h2 style="margin-top:56px">And more</h2><div class="grid g4" style="margin-top:20px">'+MORE.map(function(m){return CARD(ib(m[1])+'<h3>'+m[0]+'</h3><p>'+m[2]+'</p>')}).join('')+'</div><p class="lead" style="margin-top:28px">Prices depend on scope. <a href="#/contact">Request a quote</a> and we will respond within 24 to 48 hours.</p></div></div>'));

S.forEach(function(s){
var rel=s.rel.map(function(r){return '<a class="chip" href="#/portfolio">'+r+'</a>'}).join('');
screens.push(sec('/services/'+s.slug,head(s.n,s.d,'<a href="#/services">Services</a> / '+s.n)+'<div class="pad"><div class="wrap split"><div><h2>What is included</h2><ul class="tick">'+s.b.map(function(b){return '<li>'+b+'</li>'}).join('')+'</ul><h3 style="margin-top:28px">Related portfolio work</h3><div class="chips" style="margin-top:12px">'+rel+'</div><p style="margin-top:28px"><a class="btn" href="#/contact">Request a quote</a> <a class="btn sec" href="#/services">All services</a></p></div><img src="'+P.code+'" alt="Code editor on a laptop screen showing a web project" loading="lazy"></div></div>'));
});

screens.push(sec('/ai-solutions',head('AI Solutions','Applied AI that fits into the products and processes you already run.','AI Solutions')+'<div class="pad"><div class="wrap"><div class="grid g3" style="margin-top:0">'+AI.map(function(a){return CARD(ib(a[1])+'<h3>'+a[0]+'</h3><p>'+a[2]+'</p>')}).join('')+'</div><div style="margin-top:48px">'+CTA+'</div></div></div>'));

screens.push(sec('/industries',head('Industries','Eight industries where we apply AI and software to practical problems.','Industries')+'<div class="pad"><div class="wrap"><div class="grid g4" style="margin-top:0">'+IND.map(function(a){return CARD(ib(a[1])+'<h3>'+a[0]+'</h3><p>'+a[2]+'</p>')}).join('')+'</div></div></div>'));

screens.push(sec('/process',head('Our Process','Four stages, clear milestones and no surprises.','Process')+'<div class="pad"><div class="wrap"><div class="steps" style="margin-top:0">'+PROC.map(function(p){return '<div class="step"><h3>'+p[0]+'</h3><p>'+p[1]+'</p></div>'}).join('')+'</div><div style="margin-top:48px">'+CTA+'</div></div></div>'));

var cats=['All'].concat(Array.from(new Set(PORT.map(function(p){return p[1]}))));
screens.push(sec('/portfolio',head('Portfolio','Selected work across web, apps, marketing, AI and business development.','Portfolio')+'<div class="pad"><div class="wrap"><div class="chips" id="pf" style="margin-top:0">'+cats.map(function(c,i){return '<button class="chip btn-chip'+(i?'':' sel')+'" data-cat="'+c+'">'+c+'</button>'}).join('')+'</div><div class="grid g3" id="pgrid"></div></div></div>'));
function drawPort(c){document.getElementById('pgrid').innerHTML=PORT.filter(function(p){return c==='All'||p[1]===c}).map(function(p){return CARD('<img class="port-img" src="'+p[3]+'" alt="'+p[0]+' project preview" loading="lazy"><span class="badge">'+p[1]+'</span><h3>'+p[0]+'</h3><p>'+p[2]+'</p><a class="more" href="#/contact">Discuss a similar project →</a>')}).join('')}

screens.push(sec('/about',head('About RathiSoft','A Hyderabad-based software house serving clients worldwide.','About')+'<div class="pad"><div class="wrap split"><div><h2>Company snapshot</h2><p class="lead" style="margin-bottom:20px">RathiSoft Innovation is a Hyderabad-based software house serving clients in Pakistan, the UK, USA, Australia, Europe and the Middle East.</p><table><tr><th>Name</th><td>RathiSoft Innovation</td></tr><tr><th>Location</th><td>Hyderabad, Sindh, Pakistan</td></tr><tr><th>Projects</th><td>59+ completed</td></tr><tr><th>Experience</th><td>5+ years</td></tr><tr><th>Services</th><td>17+</td></tr><tr><th>Delivery</th><td>Fully remote</td></tr></table></div><img src="'+P.team+'" alt="Team members discussing a project at a shared desk" loading="lazy"></div></div>'+
'<div class="pad alt"><div class="wrap"><h2>Founders</h2><div class="grid g2"><div class="card person"><div class="avatar">EL</div><div><h3>Eshwar Lal</h3><span class="badge">Founder and CEO</span><p style="margin-top:8px">Leads strategy, client relationships and growth.</p></div></div><div class="card person"><div class="avatar">SP</div><div><h3>Suneel Pirkash</h3><span class="badge">Co-Founder, CTO and Manager</span><p style="margin-top:8px">Leads engineering, delivery and technical quality.</p></div></div></div></div></div>'+
'<div class="pad"><div class="wrap"><h2>Why clients choose us</h2><div class="grid g4">'+[['Broad services','globe','Web, AI, apps, marketing and security in one team.'],['Clear communication','msg','24 to 48 hour replies and regular demos.'],['NDA-ready','shield','Your ideas and code stay private.'],['Flexible models','handshake','Five ways to engage that fit your budget.']].map(function(a){return CARD(ib(a[1])+'<h3>'+a[0]+'</h3><p>'+a[2]+'</p>')}).join('')+'</div></div></div>'));

screens.push(sec('/engagement',head('Engagement Models','Choose the way of working that matches your project and budget.','Engagement')+'<div class="pad"><div class="wrap"><div class="grid g3" style="margin-top:0">'+ENG.map(function(e){return CARD('<span class="badge">'+e[1]+'</span><h3>'+e[0]+'</h3><p>'+e[2]+'</p><a class="more" href="#/contact">Request a quote →</a>')}).join('')+'</div></div></div>'));

screens.push(sec('/partnerships',head('Partnerships','Work with RathiSoft as an agency, consultant or fellow builder.','Partnerships')+'<div class="pad"><div class="wrap"><div class="grid g3" style="margin-top:0">'+PART.map(function(e){return CARD(ib('handshake')+'<h3>'+e[0]+'</h3><p>'+e[1]+'</p>')}).join('')+'</div><h2 style="margin-top:48px">What we ask of partners</h2><ul class="tick"><li>Clear briefs and a single point of contact</li><li>Fair, agreed payment milestones</li><li>Mutual respect for confidentiality</li></ul><p style="margin-top:24px"><a class="btn" href="#/contact">Become a partner</a></p></div></div>'));

screens.push(sec('/contact',head('Contact','Tell us about your project. We reply within 24 to 48 hours.','Contact')+'<div class="pad"><div class="wrap split"><div><h2>Get in touch</h2><ul class="contact-list"><li>'+ic('mail')+'<div><b>Email</b><br><a href="mailto:info@rathisoft.online" data-ev>info@rathisoft.online</a></div></li><li>'+ic('msg')+'<div><b>WhatsApp</b><br><a href="'+WA+'" target="_blank" rel="noopener">+92 348 3510584</a></div></li><li>'+ic('pin')+'<div><b>Address</b><br>Hyderabad, Sindh, Pakistan</div></li><li>'+ic('clock')+'<div><b>Hours</b><br>9 to 6</div></li><li>'+ic('globe')+'<div><b>Website</b><br>rathisoft.online</div></li><li>'+ic('users')+'<div><b>LinkedIn</b><br><a href="https://www.linkedin.com/search/results/companies/?keywords=RathiSoft%20Innovation" target="_blank" rel="noopener">RathiSoft Innovation</a></div></li></ul><iframe class="map" loading="lazy" title="Map of Hyderabad, Sindh, Pakistan" src="https://maps.google.com/maps?q=Hyderabad%2C%20Sindh%2C%20Pakistan&output=embed"></iframe></div><div class="card" style="padding:30px"><h2>Send an enquiry</h2><form id="cf" novalidate><div class="field"><label for="cn">Name</label><input id="cn" required autocomplete="name"><span class="err">Please enter your name.</span></div><div class="field"><label for="ce">Email</label><input id="ce" type="email" required autocomplete="email"><span class="err">Please enter a valid email.</span></div><div class="field"><label for="cs">Service</label><select id="cs"><option>Web Development</option><option>AI Integration and Automation</option><option>App Development</option><option>Digital Marketing</option><option>Business Development</option><option>Cybersecurity</option><option>Other</option></select></div><div class="field"><label for="cm">What do you need?</label><textarea id="cm" required></textarea><span class="err">Please describe your project.</span></div><button class="btn" type="submit">Send enquiry</button></form></div></div></div>'));

screens.push(sec('/faq',head('Frequently Asked Questions','Answers on process, communication, NDAs and engagement models.','FAQ')+'<div class="pad"><div class="wrap"><div class="acc">'+FAQ.map(function(f,i){return '<div class="acc-item"><button class="acc-q" aria-expanded="false">'+f[0]+'<svg viewBox="0 0 24 24">'+I.chev+'</svg></button><div class="acc-a">'+f[1]+'</div></div>'}).join('')+'</div><p style="margin-top:28px"><a class="btn" href="#/contact">Still have a question? Contact us</a></p></div></div>'));

screens.forEach(function(s){main.appendChild(s)});
drawPort('All');
// footer
document.getElementById('fnav').innerHTML=NAV.concat(MORENAV).map(function(n){return '<li><a href="#'+n[0]+'">'+n[1]+'</a></li>'}).join('');
document.getElementById('fsvc').innerHTML=S.map(function(s){return '<li><a href="#/services/'+s.slug+'">'+s.n+'</a></li>'}).join('');
// router
var valid={};screens.forEach(function(s){valid[s.getAttribute('data-screen')]=s});
function show(path){
if(!valid[path])path='/';
screens.forEach(function(s){s.classList.toggle('on',s===valid[path])});
var base=path.indexOf('/services/')===0?'/services':path;
document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('active',a.getAttribute('data-nav')===base)});
document.getElementById('nav').classList.remove('open');
document.getElementById('menuBtn').setAttribute('aria-expanded','false');
var t={'/':'Web, App and AI Development'};
document.title=(t[path]||(path.slice(1).split('/').pop().replace(/-/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase()})))+' | RathiSoft Innovation';
window.scrollTo(0,0);
}
show('/');
function cur(){var h=location.hash;return h.indexOf('#/')===0?h.slice(1):'/'}
if(location.hash.indexOf('#/')===0)show(cur());
window.addEventListener('hashchange',function(){show(cur())});
function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('show')},3800)}
document.addEventListener('click',function(e){
var a=e.target.closest('a[href^="#/"]');
if(a){e.preventDefault();var p=a.getAttribute('href').slice(1);try{history.replaceState(null,'','#'+p)}catch(x){}show(p);return}
var mb=e.target.closest('#menuBtn');
if(mb){var n=document.getElementById('nav');var o=n.classList.toggle('open');mb.setAttribute('aria-expanded',o);return}
var mm=e.target.closest('.menu-btn-more');
if(mm){mm.parentNode.classList.toggle('open');return}
var q=e.target.closest('.acc-q');
if(q){var it=q.parentNode;var o2=it.classList.toggle('open');q.setAttribute('aria-expanded',o2);return}
var c=e.target.closest('[data-cat]');
if(c){document.querySelectorAll('#pf .chip').forEach(function(x){x.classList.remove('sel')});c.classList.add('sel');drawPort(c.getAttribute('data-cat'));return}
});
document.addEventListener('submit',function(e){
if(e.target.id!=='cf')return;
e.preventDefault();
var ok=true;
[['cn',function(v){return v.trim().length>1}],['ce',function(v){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)}],['cm',function(v){return v.trim().length>4}]].forEach(function(r){
var el=document.getElementById(r[0]);var good=r[1](el.value);el.parentNode.classList.toggle('bad',!good);if(!good)ok=false});
if(!ok){toast('Please complete the highlighted fields.');return}
e.target.reset();
toast('Thanks, we will reply within 24 to 48 hours.');
});
});

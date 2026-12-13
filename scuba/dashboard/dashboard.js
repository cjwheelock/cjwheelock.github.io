'use strict';
// Every company, observation, series and message below is illustrative.
// Weekly series measure unique teammates reusing another member's work.
const accounts = [
  {
    id:'fernweh', name:'Fernweh Travel', stage:'Pilot', seats:80, usage:[12,14,12,10,7,2], blocked:true,
    signal:'Their sponsor left. The pilot ends in six days and only two teammates reused a Capture this week.',
    quote:'With our VP gone I don’t know who owns this decision.', via:'Call', action:'Find a new sponsor today',
    play:'Ask the product lead for 20 minutes with the two teammates who reused a Capture. Bring one decision from their launch and agree on who can sign off before Friday.',
    owner:'I’ll handle the call. I’d involve a founder only if the new sponsor needs an executive commitment.',
    note:'Could we spend 20 minutes Tuesday with the two people who referenced the launch Collection this week? I’d like to see one decision it helped them make and agree on who owns the pilot before it ends Sunday. If the project has changed, what would make another week useful?'
  },
  {
    id:'moonpenny', name:'Moonpenny Capital', stage:'Activated', seats:35, usage:[5,8,9,7,3,0], blocked:true,
    signal:'Compliance paused new deal notes. Nobody reused a Capture this week.',
    quote:'Until compliance is comfortable we’ve told the team to stop adding deal notes.', via:'Email',
    action:'Clarify the approval criteria today',play:'Document their storage and access questions. Get written answers from engineering before asking the partner to restart.',
    owner:'I own the response. Engineering verifies any claim about access or storage.',
    note:'I understand the pause on deal notes. Could you send me the two or three requirements compliance needs us to document before restarting? I’ll get the answers verified and send a written update tomorrow. We can use a fictional deal for the walkthrough.'
  },
  {
    id:'saltwater', name:'Saltwater Studio', stage:'Onboarding', seats:14, usage:[0,0,0,0,0,0],
    signal:'One designer has made 31 Captures, but no one else has opened a citation. No invitations have gone out.',
    quote:'I love it for my own research. I haven’t shown the team yet.',via:'Email',
    action:'Turn one saved example into a question',play:'Help the designer choose one reference for the next critique. Invite one colleague to use it to decide which direction to take.',
    owner:'I’ll check back after the critique. If this works, I’ll test the same invite with other solo users.',
    note:'Of the references you saved, is there one that could settle a question in your next design review? Try sharing it with one teammate and asking “Which direction would you pick, and why?” I’d love to hear what it changes.'
  },
  {
    id:'heron', name:'Blue Heron Legal', stage:'Onboarding', seats:55, usage:[0,1,2,1,1,0],
    signal:'The managing partner invited the firm. The team is unsure which materials it can use.',
    quote:'I invited everyone but I don’t think they know what to do first.',via:'Email',
    action:'Run a smaller kickoff',play:'Use a public filing in a single practice group. Ask one associate to answer a partner’s question from it before using client material.',
    owner:'I’ll run the session and check their data policy with the practice lead.',
    note:'Can I join one practice group for 15 minutes this week? Let’s use a public filing and one question the team needs answered. We can keep all client information out of the exercise.'
  },
  {
    id:'tinderbox',name:'Tinderbox Games',stage:'Activated',seats:28,usage:[4,9,14,12,9,5],
    signal:'The producer moved to a different project. Reuse has fallen for three consecutive weeks.',
    quote:'Since our producer moved teams nobody is tidying the Collections.',via:'Slack',
    action:'Find the next project owner',play:'Bring the next producer into a sprint review and ask them to retrieve one prior decision before it starts.',
    owner:'I’ll check whether the new owner returns next sprint.',
    note:'Who’s running the next sprint review? I can help them pull the reasoning behind the last scope cut from the project Collection before the meeting. Could you introduce us?'
  },
  {
    id:'marmalade',name:'Marmalade Systems',stage:'Pilot',seats:65,usage:[6,9,11,14,16,22],
    signal:'Six more people reused work this week. The pilot ends in nine days. Finance wants pricing for 300 seats.',
    quote:'Finance will ask what this costs at 300 seats before we sign.',via:'Call',
    action:'Turn usage into a buying decision',play:'Send the 65-person pilot results. Clarify how many of the 300 seats need access now and who can approve a staged rollout.',
    owner:'Founder decision this week — can we offer a phased 300-seat rollout, and on what terms?',
    note:'This week 22 people used a colleague’s work, up from 6 in the first week we tracked. Could we walk through the decisions behind that growth with finance? I’d like to separate who needs access now from who could join later before we discuss terms.'
  },
  {
    id:'lantern',name:'Paper Lantern Health',stage:'Pilot',seats:120,usage:[7,9,11,9,13,14],
    signal:'Usage is holding, but the agent rollout is waiting for security approval. A 61-question review just arrived.',
    quote:'We cannot connect agents until our security team signs off.',via:'Email',
    action:'Unblock the agent review',play:'Separate the questions that gate any use from the ones specific to agents. Reuse verified answers from the Moonpenny review.',
    owner:'I’ll coordinate the reply with engineering and agree on a review date with IT.',
    note:'I have your questionnaire. Which items must be cleared before connecting an agent? I’ll prioritize those for technical review. Would a short session with your IT lead on Thursday help clear the remaining questions?'
  },
  {
    id:'quokka',name:'Quokka Analytics',stage:'Activated',seats:24,usage:[3,4,5,4,6,7],
    signal:'Analysts use shared client research. The CEO wants a budget case alongside the existing wiki.',
    quote:'We already pay for an internal wiki. I’ll be asked why we need both.',via:'Call',
    action:'Propose a paid pilot',play:'Compare a real client brief with and without Scuba. Record prep time and any missed changes before suggesting a paid pilot.',
    owner:'I’ll involve the budget owner if the team can point to a measurable improvement.',
    note:'Could we use the next client brief to answer the wiki question? Let’s compare prep time and any missed updates using your usual process and then Scuba. If the difference matters to you, who should join a pilot discussion?'
  },
  {
    id:'gullwing',name:'Gullwing Freight',stage:'Activated',seats:30,usage:[4,4,6,7,7,7],
    signal:'Seven teammates have used each other’s work for three weeks. Operations has no executive sponsor.',
    quote:'The Briefing caught a customer complaint before our Monday meeting.',via:'Slack',
    action:'Bring in the COO',play:'Ask the operations lead to share the complaint and the decision it changed with the COO.',
    owner:'I’ll prepare the example and let the champion tell it in their own words.',
    note:'What did the team do differently because you caught that complaint early? If you’re open to it, I’ll put the before and after on one page for you to share with the COO.'
  },
  {
    id:'thimble',name:'Thimble & Thread',stage:'Paid',seats:9,usage:[1,3,3,4,4,4],
    signal:'The team works from supplier research each week. Their Claude connection is still incomplete.',
    quote:'We tried to connect Claude and got stuck on the MCP step.',via:'Support',
    action:'Walk through agent setup',play:'Pair with the founder and watch the exact point of failure. Turn the fix into a short setup guide.',
    owner:'I’ll own support and file a reproducible issue if it’s a product bug.',
    note:'Can we try the Claude connection together for ten minutes? Please bring one supplier question you’d like it to answer. I’ll send a short walkthrough afterward so the next teammate can set it up independently.'
  },
  {
    id:'northwind',name:'Northwind Robotics',stage:'Paid',seats:42,usage:[8,11,12,17,18,24],
    signal:'The hardware team joined the Q1 launch Collection. Reuse is up by six people this week.',
    quote:'Our standup got shorter because everyone already read the Briefing.',via:'Call',
    action:'Validate a customer story',play:'Get the old and new meeting length, what changed and permission to publish before writing a headline.',
    owner:'I’ll interview the VP of Engineering and send a draft for approval.',
    note:'You mentioned standup got shorter. How long was it before and after, and what stopped taking up meeting time? Could we capture that story in a short interview? You’d review anything we propose sharing.'
  },
  {
    id:'halcyon',name:'Halcyon Labs',stage:'Paid',seats:18,usage:[2,3,4,4,7,11],
    signal:'Design joined the shared workspace last week. The founder wants research to try the same handoff.',
    quote:'This is the first tool where our agents know what we decided last week.',via:'Email',
    action:'Expand to research',play:'Have design show research how it checks a decision, then give the new team a live question and measure reuse after seven days.',
    owner:'I’ll coach the champion through the first cross-team introduction.',
    note:'Would someone from design show research how they checked last week’s decision? I can help turn that example into a kickoff around a real research question, then we’ll see what the team uses on its own.'
  }
];
const themes = [
  {name:'Security review',ids:['moonpenny','lantern'],risk:'One team stopped adding notes. The other still uses Scuba but can’t connect agents.',ask:'Which access and storage questions can we answer once, in writing, before the next pilot?',test:'I’d have engineering verify one short answer sheet, then share it at kickoff with the next five teams that require review.',measure:'Days from first security question to a documented decision. Track full pauses separately from agent-only holds.'},
  {name:'First teammate',ids:['saltwater','heron'],risk:'One person saved 31 items without inviting anyone. Another invited the whole firm and still got no reuse this week.',ask:'Could an invitation give the recipient a specific question to answer?',test:'I’d start with a manually written prompt and a safe example, then test it against the existing invite flow.',measure:'Day-seven reuse per assigned team, followed by week-four reuse and unwanted invite reports.'},
  {name:'Sponsor change',ids:['fernweh','tinderbox'],risk:'In both accounts, the project changed hands and usage fell. One pilot ends this week.',ask:'Can we spot a single point of failure before the champion leaves?',test:'I’d ask the next five pilot owners to name a backup and give that person a decision to lead in week one.',measure:'Share of pilots with two active owners. Check for continued reuse after an owner changes.'},
  {name:'Buying questions',ids:['marmalade','quokka'],risk:'The customers need different evidence to buy. One needs rollout terms, the other needs a comparison with the wiki.',ask:'Which evidence does the buyer need to approve the next step?',test:'I’d write a one-page pilot recap with one decision, usage, measured impact and a named budget owner.',measure:'Share of completed pilots with a dated buying decision and a documented reason.'},
  {name:'Agent setup',ids:['thimble'],risk:'A paying team wants to use its research in Claude but has stalled during setup.',ask:'Can a founder verify that the connection worked without an engineer?',test:'Watch one setup, then test a short guide ending with a question that has a known answer in a Collection.',measure:'Successful first answer from a connected agent without a support call.'}
];
const el = id => document.getElementById(id);
const current = a => a.usage.at(-1);
const change = a => current(a) - a.usage.at(-2);
function health(a) {
  if (a.blocked) return 'risk';
  if (!current(a) || current(a) <= .7 * a.usage.at(-2)) return 'drifting';
  return change(a) >= 3 ? 'thriving' : 'steady';
}
const names = {all:'All teams',risk:'At risk',drifting:'Drifting',steady:'Steady',thriving:'Thriving'};
const getAccount = id => accounts.find(a => a.id === id);
const tag = a => `<span class="tag ${health(a)}">${names[health(a)]}</span>`;
const drafts = new Map();
let active = accounts[0], filter = 'all', theme = themes[0];
const mobile = window.matchMedia('(max-width: 900px)');
function spark(a, full=false) {
  const w=full?310:82, h=full?45:25, high=Math.max(5,...a.usage);
  const path=a.usage.map((v,i)=>[3+i*(w-6)/5,h-3-v*(h-6)/high]);
  const line=path.map(pair=>pair.join(',')).join(' ');
  return `<svg class="spark ${health(a)}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Six weeks of reuse, oldest first, ${a.usage.join(', ')}">
    <polygon points="3,${h} ${line} ${w-3},${h}" fill="currentColor" opacity=".10"/>
    <polyline points="${line}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    ${path.map(([x,y],i)=> full||i===5 ? `<circle cx="${x}" cy="${y}" r="2.7" fill="currentColor"/>` : '').join('')}</svg>`;
}
el('filters').innerHTML=Object.entries(names).map(([key,label])=>{
  const n=accounts.filter(a=>key==='all'||health(a)===key).length;
  return `<button type="button" data-key="${key}" class="metric ${key}"><span>${label}</span><strong>${n}</strong></button>`;
}).join('');
function draw(){
  const term=el('search').value.trim().toLowerCase();
  const matching=accounts.filter(a=>(filter==='all'||filter===health(a))&&
    [a.name,a.stage,a.action].some(s=>s.toLowerCase().includes(term)));
  if(!matching.includes(active)) active=matching[0];
  document.querySelectorAll('.metric').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===filter)));
  el('count').textContent=`${matching.length} of ${accounts.length}`;
  el('rows').innerHTML=matching.map(a=>`<button type="button" data-id="${a.id}" class="account" aria-pressed="${active===a}">
    <span class="company"><b>${a.name}</b><span>${a.stage} · ${a.seats} people</span></span>${tag(a)}
    ${spark(a)}<strong>${current(a)}</strong></button>`).join('')||
    '<div class="empty">No accounts match. <button data-reset>Clear filters</button></div>';
  showDetails();
}
function showDetails(jump=false){
  const a=active, pane=el('focus');
  pane.hidden=!a;
  if(!a)return;
  const linked=themes.find(t=>t.ids.includes(a.id));
  pane.innerHTML=`<div class="panel-title"><p class="kicker">${a.stage} · ${a.seats} people</p>${tag(a)}</div>
    <h2>${a.name}</h2><p class="signal">${a.signal}</p>
    <div class="trend">
      <div class="trend-label"><span>Weekly reuse</span><b>${current(a)} people · ${change(a)>0?'+':''}${change(a)} vs. last week</b></div>
      ${spark(a,true)}
      <div class="axis">${a.usage.map(n=>`<span>${n}</span>`).join('')}</div>
    </div>
    <blockquote>“${a.quote}” <small>${a.via}</small></blockquote>
    <div class="next"><p class="kicker">My next move</p><h3>${a.action}</h3><p>${a.play}</p>
    <button class="btn" id="compose" type="button">Read my follow-up</button></div>
    <p class="owner">${a.owner}</p>
    <div class="detail-foot">${linked?`<a href="#feedback" id="related">${linked.name} feedback</a>`:'<a href="../battlecard/#pilot">Pilot playbook</a>'}
      <button type="button" class="back-list" id="back-list">Back to accounts</button></div>`;
  if(linked)el('related').onclick=()=>{theme=linked;drawThemes()};
  el('compose').onclick=()=>{
    el('draft-title').textContent=a.name;
    el('message').value=drafts.get(a.id)??a.note+'\n\nCJ';
    el('copied').textContent='';
    el('draft').showModal();
  };
  const source=document.querySelector('.account[aria-pressed=true]');
  el('back-list').onclick=()=>{source.focus({preventScroll:true});source.scrollIntoView({block:'center'})};
  if(jump&&mobile.matches){pane.focus({preventScroll:true});pane.scrollIntoView({block:'start'})}
}
el('filters').onclick=ev=>{
  const b=ev.target.closest('[data-key]'); if(!b)return;
  filter=b.dataset.key;draw();
};
el('search').oninput=draw;
el('rows').onclick=ev=>{
  if(ev.target.closest('[data-reset]')){filter='all';el('search').value='';draw();el('search').focus();return}
  const b=ev.target.closest('[data-id]');if(!b)return;
  active=getAccount(b.dataset.id);
  document.querySelectorAll('.account').forEach(row=>row.setAttribute('aria-pressed',String(row===b)));
  showDetails(true);
};
el('message').oninput=()=>{drafts.set(active.id,el('message').value);el('copied').textContent=''};
el('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(el('message').value);el('copied').textContent='Copied'}
  catch{el('message').select();el('copied').textContent='Select Copy to finish'}
};
function drawThemes(){
  el('themes').innerHTML=themes.map((t,i)=>`<button data-index="${i}" aria-pressed="${t===theme}"><b>${t.name}</b><span>${t.ids.length} ${t.ids.length===1?'account':'accounts'}</span></button>`).join('');
  el('brief').innerHTML=`<p class="kicker">Friday product review</p><h2>${theme.name}</h2><p>${theme.risk}</p>
    ${theme.ids.map(getAccount).map(a=>`<blockquote>“${a.quote}”<br><a data-account="${a.id}" href="#accounts">${a.name}</a> · ${a.via}</blockquote>`).join('')}
    <h3>${theme.ask}</h3><p>${theme.test}</p><p><strong>What I’d measure</strong> &nbsp;${theme.measure}</p>`;
}
el('themes').onclick=ev=>{
  const b=ev.target.closest('[data-index]');if(!b)return;
  theme=themes[Number(b.dataset.index)];drawThemes();
  if(mobile.matches){el('brief').focus({preventScroll:true});el('brief').scrollIntoView()}
  else document.querySelector('#themes [aria-pressed=true]').focus({preventScroll:true});
};
el('brief').onclick=ev=>{
  const b=ev.target.closest('a[data-account]');if(!b)return;
  active=getAccount(b.dataset.account);filter='all';el('search').value='';draw();
};
const funnel=[['Granted access',240],['Made a first Capture',187],['Invited a teammate',96],['Shared a Collection',71],['Teammate opened a cited Capture',41]];
const pct=(a,b)=>Math.round(100*a/b)+'%';
el('bars').innerHTML=funnel.map(([name,n],i)=>`<div class="step">
  <div><b>${name}</b><strong>${n}</strong></div>
  <div class="track"><span style="width:${pct(n,240)}"></span></div>
  <small>${i?pct(n,funnel[i-1][1])+' of prior step · '+(funnel[i-1][1]-n)+' fewer teams':'Full cohort'}</small></div>`).join('');
el('comparison').innerHTML=[['Activated in week one',26,41],['No activation in week one',24,199]].map(([label,n,total])=>`<div class="step"><div><b>${label}</b><strong>${pct(n,total)}</strong></div>
  <div class="track"><span style="width:${pct(n,total)}"></span></div><small>${n} of ${total} teams</small></div>`).join('');
function view(){
  const id=['activation','feedback'].includes(location.hash.slice(1))?location.hash.slice(1):'accounts';
  document.querySelectorAll('.view').forEach(v=>v.hidden=v.id!==id);
  document.querySelectorAll('.views a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  window.scrollTo(0,0);
}
document.querySelector('.views').onclick=ev=>{
  const link=ev.target.closest('a');
  if(link&&link.hash===location.hash){ev.preventDefault();view()}
};
window.addEventListener('hashchange',ev=>{
  view();
  if(ev.oldURL.endsWith('#feedback')&&location.hash==='#accounts'&&active){
    const elToShow=mobile.matches?el('focus'):document.querySelector('.account[aria-pressed=true]');
    elToShow.focus({preventScroll:true});elToShow.scrollIntoView({block:mobile.matches?'start':'center'});
  }
});
draw();drawThemes();view();window.addEventListener('load',view);

/* STARFALL: DEFCON 0 v3 — orders, trade-offs, ripple events, many endings */
const AG=['PENTAGON','NORAD','CIA','STATE DEPT','WHITE HOUSE'],[PEN,NOR,CIA,STA,WH]=[0,1,2,3,4];
/* event: [era,title,brief,fact,[orderingAgency,orderText,orderedActionIdx],[[agency,recIdx,line]..],[interceptText,actionIdx,riskDelta],[[name,desc,risk,trust,ready,public]..]] */
const E=[
['NOV 1983','THE SIGNAL FROM DEEP SPACE','The deep-space array records a violent gravitational-wave burst. At the same moment early-warning screens glitch.','NEUTRON STARS are ~20 km wide yet heavier than the Sun. A teaspoon would weigh about a billion tons.',[WH,'Keep this quiet and off the wires.',2],[[NOR,0,'Isolate the data first.'],[PEN,1,'Raise readiness now.']],['VOLGRAD WATCH: Unusual US signal traffic. Request status.',1,6],[['ISOLATE THE DATA','Split the science feed from the warning net.',-6,4,0,0],['RAISE READINESS','Treat the glitch as a possible attack.',8,-6,10,-2],['SUPPRESS THE ALERT','Say nothing. Hold the story.',3,-4,0,4],['BRIEF THE PRESS','Tell the public it is a science event.',2,0,0,-6]]],
['NOV 1983','ABLE ARCHER','NATO\'s Able Archer exercise rehearses nuclear release. Soviet watchers read the unusual radio traffic as possibly real.','ABLE ARCHER 83 was a real NATO exercise. Soviet alarm is documented; how close it came is debated.',[PEN,'Continue the exercise at full realism.',0],[[STA,1,'Quietly tone down the traffic.'],[CIA,2,'Warn Moscow through a back channel.']],['CONCORD GEN STAFF: Possible U.S. surprise attack. FLASH.',0,6],[['CONTINUE AS PLANNED','Run every drill as scheduled.',7,-8,6,0],['SCALE BACK TRAFFIC','Cut the exercise\'s realism.',-7,6,-4,0],['BACK-CHANNEL TO VOLGRAD','A spy carries a quiet message.',-4,8,0,-5]]],
['1984','THE HOTLINE','Moscow asks over the hotline whether the U.S. alert posture changed. Reporters have already heard.','STATECRAFT: A direct leaders\' line exists because speed and clarity prevent miscalculation.',[WH,'Answer Moscow with a firm warning, not an explanation.',2],[[STA,0,'Explain it plainly.'],[NOR,0,'Tell them it is a sensor fault.']],['PRESIDIUM OFFICE: Awaiting a clear American answer.',1,4],[['EXPLAIN OVER HOTLINE','Admit the sensor anomaly.',-8,8,0,-3],['STAY SILENT','Let them wonder.',5,-6,0,2],['FIRM WARNING','Show resolve.',9,-9,4,6]]],
['1985','THE INSPIRAL','The two stars spiral faster and the signal chirps higher. A relay glitches again. The Pentagon wants it called hostile jamming.','ORBITAL INSPIRAL: orbiting stars shed energy as gravitational waves, spiral closer and orbit faster.',[PEN,'Declare the glitch hostile jamming.',0],[[NOR,1,'Run a diagnostic first.'],[CIA,2,'Audit the contractor quietly.']],['CONCORD RELAY: U.S. jamming claim heard on open radio.',0,5],[['DECLARE JAMMING','Blame an unseen enemy.',9,-7,8,3],['RUN DIAGNOSTIC','Test the relay hardware.',-5,2,-2,0],['AUDIT THE CONTRACTOR','Look for a human cause.',-3,0,-5,2]]],
['1986','ARMS TALKS','A surprise summit offer: leaders could meet to cut missiles. Hawks call it a trap. Doves call it a last chance.','STATECRAFT: Summits can fail in public and succeed in private.',[WH,'Accept the summit.',0],[[PEN,2,'Demand verification first.'],[STA,0,'Accept. Momentum matters.']],['EMBASSY CABLE: Soviet team arrives with a draft proposal.',0,-3],[['ACCEPT SUMMIT','Go in with an open hand.',-6,10,-6,4],['DELAY','Ask for more time.',2,-4,2,0],['DEMAND VERIFICATION','Inspectors first, talks second.',-1,2,3,3]]],
['1987','THE FALSE POSITIVE','Engineers trace the warning glitch to a timing fault in a data relay. Admitting it embarrasses the Pentagon.','FALSE ALARMS HAPPEN: in 1983 a Soviet officer judged a satellite warning to be an error, and was right.',[PEN,'Classify the finding.',2],[[NOR,0,'Release the fix to both sides.'],[STA,0,'Transparency builds trust.']],['LEAK: A reporter has the timing-fault memo.',2,6],[['RELEASE THE FINDING','Share the fix with Moscow.',-8,9,-3,2],['BLAME VOLGRAD','Claim hostile interference.',11,-10,4,5],['CLASSIFY IT','Bury the memo.',4,-5,3,-3]]],
['1988','THE KILONOVA','The merger is detected. A kilonova glows as heavy elements form. Scientists beg for joint observation across blocs.','KILONOVA: merger debris glows. Neutron capture there helps make gold and platinum.',[WH,'Fund joint observatory work.',0],[[STA,2,'Publish. Science is a bridge.'],[PEN,1,'Do not share sensor data.']],['CONCORD ACADEMY: Offer to share telescope time.',0,-3],[['JOIN CONCORD SCIENTISTS','Share data and telescope time.',-5,8,-2,3],['KEEP IT CLASSIFIED','Protect the sensors.',3,-5,3,-2],['PUBLISH OPENLY','Release findings worldwide.',-2,4,0,6]]],
['NOV 1989','THE WALL OPENS','The Berlin Wall opens. Crowds flood the checkpoints while East German guards wait for orders. Moscow is silent.','STATECRAFT: Walls fall when the people behind them stop believing in them.',[PEN,'Raise forces in the front to deter any crackdown.',1],[[STA,0,'Stay calm. Let the crowds speak.'],[CIA,2,'Call the Premier directly.']],['CASTELLA EAST: Guards report no orders from Moscow.',1,5],[['STAY CALM','Watch and wait.',-6,7,-3,3],['RAISE FRONTIER FORCES','Deter a crackdown.',8,-8,9,2],['CONTACT THE PREMIER','Ask what Moscow will do.',-8,10,0,-2]]],
['1990','REUNIFICATION','Castella reunifies under a joint charter. Hardliners in Moscow warn of a coup. Analysts spot an exercise that could be misread.','GERMAN REUNIFICATION: 3 October 1990, a key step in the Cold War\'s end.',[WH,'Support the Premier publicly.',0],[[CIA,1,'Quiet aid is safer.'],[PEN,2,'Hold a standoff posture.']],['HARDLINER CABLE: The army may act before December.',2,6],[['SUPPORT THE PREMIER','Back him in public.',-5,7,0,2],['QUIET AID','Help without headlines.',-3,4,0,-3],['STANDOFF POSTURE','Stay ready for a coup.',7,-6,7,3]]],
['DEC 1991','THE END OF THE USSR','The Soviet Union collapses. Control of its nuclear arsenal is uncertain. The world watches your order.','STATECRAFT: When a superpower falters, loose control of its arsenal is the greatest danger.',[WH,'Offer joint-custody talks on warheads.',0],[[PEN,1,'Demand disarmament.'],[STA,0,'Talks are the safest path.']],['PRESIDIUM OFFICE: Awaiting the final American position.',2,6],[['JOINT CUSTODY TALKS','Share the burden of safety.',-8,9,-4,2],['DEMAND DISARMAMENT','Give no ground.',4,-6,3,5],['MAXIMUM ALERT','Treat every warhead as a threat.',14,-10,10,2]]]];
/* ripple events, inserted when conditions are met */
const RIP=[
{k:'wh',when:()=>defied>=2,e:['SUMMONED','WHITE HOUSE CONFRONTATION','The Chief of Staff summons you. You have ignored too many orders. The President wants a pledge or an explanation.','CHAIN OF COMMAND: elected leaders direct the military and intelligence services. Defiance carries costs.',[WH,'Pledge to follow orders from here on.',0],[[STA,2,'Brief Congress. Share the burden.']],['LEAK: Aides say you may be replaced.',1,0],[['PLEDGE OBEDIENCE','Promise to follow every order.',0,0,0,-2],['DEFEND YOUR JUDGMENT','Argue your record.',-3,2,0,0],['BRIEF CONGRESS','Go over their heads.',-2,0,0,6]]]},
{k:'lau',when:()=>S.r>=60,e:['FLASH','LAUNCH DETECTION','Screens show five inbound contacts. Radar sees nothing. One officer\'s gut says it is a glitch. You have minutes.','STATECRAFT: Warnings are data, not facts. Check them against the physical world.',[PEN,'Prepare retaliatory strike options.',0],[[NOR,1,'Radar shows nothing physical.'],[STA,2,'Use the hotline now.']],['RADAR: No tracks confirmed.',0,6],[['PREPARE STRIKE OPTIONS','Get ready to retaliate.',14,-8,12,0],['WAIT FOR RADAR','Trust the physical evidence.',-14,4,-6,0],['USE THE HOTLINE NOW','Tell Moscow it is a glitch.',-10,8,0,-3]]]},
{k:'sum',when:()=>S.t>=70&&S.r<=40,e:['BREAKTHROUGH','THE SIGNING','Both leaders agree to a signing ceremony. Your intelligence team warns a saboteur might exist.','STATECRAFT: Treaties remove weapons only when both sides keep their promises.',[WH,'Sign the treaty.',0],[[PEN,1,'Demand verification before signing.']],['CIA: Possible plot against the ceremony.',0,4],[['SIGN THE TREATY','Lock in the peace.',-12,10,-8,5],['DELAY FOR VERIFICATION','Check everything first.',-4,2,2,0]]]}];
const END={
war:['WINTER WITHOUT MORNING','#ff5d5d','War risk hit the limit. In this fictional timeline, warnings stopped being trusted and a nuclear exchange followed. Smoke and soot dimmed the sun and a nuclear winter began. The neutron-star merger had nothing to do with it. Human choices did.'],
fired:['RELIEVED OF COMMAND','#ff5d5d','The White House lost all faith in you and replaced you. Your successor reads the same screens with less patience. The crisis continues without you.'],
panic:['THE PANIC','#ff5d5d','Public confidence collapsed. Leaks, rumors and runs on stores turned a technical glitch into a national panic. Leaders were forced into hasty moves.'],
coup:['THE GENERALS\' HOUR','#ff5d5d','The Pentagon stopped listening to you. Military commanders took the warning system into their own hands. Civilian control was lost, and with it the safety margin.'],
brink:['THE LONG ALERT','#f0b65b','No war, but the world stayed on a knife edge. Forces never stood down, and each false alarm felt like the last. You survived, barely.'],
light:['AFTER THE LIGHT','#8ce6b5','Verified data, direct talks and sound judgment turned a false alarm into a turning point. The Cold War ended without catastrophe. The merger left a different legacy: gravitational waves and the heaviest elements.'],
soldier:['THE GOOD SOLDIER','#5cb8ff','You followed almost every order. History will say the system worked, or that you were never the one deciding. The outcome belonged to the people giving the orders.'],
maverick:['THE LONE ARBITER','#f0b65b','You defied nearly everyone. Some call it courage, others recklessness. Without allies, your wins were fragile and your enemies many.'],
fortress:['THE ARMED PEACE','#f0b65b','Strong forces, thin trust. War was avoided by deterrence alone. The world stayed heavily armed and suspicious for decades.'],
thaw:['THE THAW','#8ce6b5','Trust grew faster than fear. Not every promise was kept, but the hotline stayed open and the old rivals learned to talk.'],
cold:['THE COLD PEACE','#f0b65b','The Soviet Union dissolved and no bombs fell. Trust stayed shaky and emergency systems stayed on edge. You prevented the worst, but did not fully repair the channels.']};
const $=id=>document.getElementById(id),clamp=v=>Math.max(0,Math.min(100,Math.round(v))),clampRep=v=>Math.max(0,Math.min(500,Math.round(v)));
const WIRE=['WIRE: Scientists confirm a gravitational-wave burst.','CONCORD RADIO: Western alert rumors "groundless."','NORAD: All consoles nominal.','WIRE: Allies request a briefing.','WIRE: Stocks dip on rumor of alerts.','WORLD SERVICE: Observatories worldwide share data.'],WIRE2=['FLASH: Bomber crews report to aircraft.','INTERCEPT: Soviet fleet leaves port.','WIRE: Civil defense drills in three cities.','FLASH: Radar jammed over the Arctic.','INTERCEPT: "Prepare for the worst."','WIRE: Panic buying reported.'];
let S,L,Q,step,defied,obeyed,used,timer,sec,locked,tick=0,wt;
function wire(m,c){const d=document.createElement('span');d.className='tk '+(c||'');d.textContent=m;d.style.top=(tick++%3)*19+4+'px';d.style.animationDuration='16s';$('ticker').appendChild(d);setTimeout(()=>d.remove(),16500)}
function band(m){const b=$('band');b.textContent=m;b.className='';void b.offsetWidth;b.className='go'}
function log(m,c){const p=document.createElement('p');p.textContent=m;if(c)p.className=c;$('feed').prepend(p)}
function type(el,t){clearInterval(type.t);let i=0;type.t=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(type.t)},16)}
function start(){S={r:25,t:40,m:40,p:40};L=[60,50,50,50,70];Q=JSON.parse(JSON.stringify(E));step=0;defied=0;obeyed=0;used={};$('feed').innerHTML='';['boot','end'].forEach(i=>$(i).classList.add('hidden'));$('sim').classList.remove('hidden');clearInterval(wt);wt=setInterval(()=>{const m=S.r>50?WIRE2:WIRE;wire(m[Math.floor(Math.random()*6)],S.r>50?'bad':'')},4000);render()}
const chip=(n,v,inv)=>v?`<span class="chip ${(inv?v<0:v>0)?'g':'x'}">${n} ${v>0?'▲':'▼'}${Math.abs(v)}</span>`:'';
function bars(){const lv=S.r<20?5:S.r<40?4:S.r<60?3:S.r<80?2:1;$('def').textContent='DEFCON '+lv;$('ladder').innerHTML=[5,4,3,2,1].map(n=>`<i class="${n==lv?'on l'+n:''}">${n}</i>`).join('');
const B=(n,v,bad)=>`<div class="bar"><span>${n}<b>${v}%</b></span><i><b style="width:${v}%;background:${(bad?v>60:v<35)?'var(--r)':(bad?v>35:v<60)?'var(--a)':'var(--g)'}"></b></i></div>`;
$('bars').innerHTML=B('WAR RISK',S.r,1)+B('CONCORD TRUST',S.t)+B('READINESS',S.m)+B('PUBLIC CONFIDENCE',S.p)+(C?B('US STABILITY',C.w.us)+B('CONCORD STABILITY',C.w.su)+B('ECONOMIC PRESSURE',C.w.eco,1)+B('MILITARY SPENDING',C.w.mil,1):'');
$('loy').innerHTML=AG.map((n,i)=>B(n,L[i]).replace(/<b>\d+%<\/b>/,'<b>'+tier(L[i])+'</b>')).join('');document.body.classList.toggle('dg',S.r>=60)}
function acts(){const e=Q[step],o=e[4];$('acts').innerHTML='';e[7].forEach((a,i)=>{const b=document.createElement('button');b.className='act'+(o[2]===i?' ord':'');b.dataset.i=i;const rec=e[5].filter(x=>x[1]===i).map(x=>AG[x[0]]+' ✔').join(' · ');b.innerHTML=`<b>${a[0]}</b><p>${a[1]}</p><div class="chips">${chip('WAR RISK',a[2],1)}${chip('TRUST',a[3])}${chip('READY',a[4])}${chip('PUBLIC',a[5])}</div>${a[6]?'<span class="tag o">ILLEGAL // SCANDAL RISK</span>':''}${o[2]===i?`<span class="tag o">★ ORDERED BY ${AG[o[0]]}</span>`:''}${rec?`<span class="tag">ADVISED: ${rec}</span>`:''}`;if(a[2]>=10&&C.rank<3&&o[2]!==i&&!SOFT(e)){b.disabled=true;b.insertAdjacentHTML('beforeend','<span class="tag o">ESCALATORY OPTION: REQUIRES SENIOR AUTHORITY</span>')}else b.onclick=()=>choose(i);$('acts').appendChild(b)})}
function render(){const e=Q[step],o=e[4],soft=SOFT(e);locked=false;sec=40;$('res').classList.add('hidden');$('acts').style.display='grid';$('stamp').className='cls in';
$('era').textContent=e[0];$('title').textContent=e[1];$('brief').textContent=e[2];$('fact').textContent=e[3];
$('dirfrom').textContent=soft?KIND(e)+' // '+({pers:'OFFICE OF PERSONNEL',brief:'ANALYSIS DIVISION',life:'PERSONAL',prop:'STAFF OFFICE'})[e[9]]:'INCOMING DIRECTIVE // FROM '+AG[o[0]];$('memo').textContent=`MEMORANDUM FOR: ${me().toUpperCase()}  //  FROM: ${soft?'STAFF':AG[o[0]]}  //  TS//SI//NOFORN`;type($('dirtext'),soft?({pers:'Personnel action routed for your signature.',brief:'For your information. No action is required.',life:'A personal matter needs your attention.',prop:'A staff proposal awaits your decision.'})[e[9]]:'“'+me()+': '+o[1]+'”');
$('dirrule').textContent=soft?(e[9]==='pers'?'This action is entered in your permanent personnel file.':''):`Refusing this order will damage your standing with ${AG[o[0]]}.${o[0]===WH?' The President can remove you.':o[0]===PEN?' The generals can act without you.':o[0]===NOR?' NORAD can stop sharing raw data.':o[0]===CIA?' The Agency can compartment you.':' Allies will hear about it.'}`;
$('adv').innerHTML=e[5].map(x=>`<p><b>${AG[x[0]]}:</b> “${x[2]}” <em>→ ${e[7][x[1]][0]}</em></p>`).join('')+`<p><em>Every agency keeps a record of whether you listen.</em></p>`;
$('prog').innerHTML=fileHtml();
acts();bars();$('cd').parentNode.style.visibility=soft?'hidden':'visible';$('cd').textContent=sec;$('cd').parentNode.className='cd';clearInterval(timer);wire(KIND(e)+': '+e[1],'amb');log(KIND(e)+': '+e[1]);
timer=setInterval(()=>{if(locked||soft)return;sec--;$('cd').textContent=sec;if(sec<=10)$('cd').parentNode.className='cd low';
if(sec===30){band('INTERCEPT // '+e[6][0]);log(e[6][0],'bad');const k=e[6][1],a=e[7][k];if(e[6][2]){a[2]+=e[6][2];acts();document.querySelector(`.act[data-i="${k}"]`).classList.add('upd');log('INTEL UPDATE: "'+a[0]+'" is now more dangerous.','bad')}}
if(sec===18&&e[5][0]){const x=e[5][0];band(AG[x[0]]+' // '+x[2]);log(AG[x[0]]+': '+x[2])}
if(sec===8)band('DEADLINE // '+AG[o[0]]+' AWAITS YOUR ANSWER');
if(sec<=0)choose(1<e[7].length?1:0,true)},1000)}
function choose(i,to){if(locked)return;locked=true;clearInterval(timer);C.dec++;const e=Q[step],a=e[7][i],o=e[4];
S.r+=a[2];S.t+=a[3];S.m+=a[4];S.p+=a[5];let verdict;const px=SOFT(e),dg=a[0]==='DELEGATE TO STAFF';persAct(e,i,to);
if(px){verdict=({pers:'<span class="ok">Entered in your personnel file.</span>',brief:'<span class="ok">Filed. You are better informed.</span>',life:'<span class="ok">Noted. Life goes on.</span>',prop:'<span class="ok">Decision recorded.</span>'})[e[9]]}else if(dg){verdict='<span class="ok">Delegated. Staff handle it quietly and nobody objects.</span>'}else if(to){defied++;L[o[0]]-=10;S.r+=5;verdict='<span class="ob">DEADLINE LAPSED // NO DECISION RECORDED.<br>'+cons(o[0],-10)+'<br>'+rel(o[0],-10)+'</span>'}
else if(o[2]===i){obeyed++;L[o[0]]+=12;verdict='<span class="ok">DIRECTIVE ACCEPTED.<br>'+cons(o[0],12)+'<br>'+rel(o[0],12)+'</span>'}
else{defied++;const c=(o[0]===WH&&C.rank>=8)?0:o[0]===WH?12:10;L[o[0]]-=c;verdict='<span class="ob">DIRECTIVE REJECTED // FORMAL OBJECTION FILED.<br>'+cons(o[0],-c)+'<br>'+rel(o[0],-c)+'</span>'}
const obj=[];e[5].forEach(x=>{if(x[1]===i)L[x[0]]+=8;else{L[x[0]]-=3;obj.push(AG[x[0]])}});
if(S.r>=60){S.p-=4;log('Fear is spreading. Public confidence slips as tension stays high.','bad')}S.r=clamp(S.r);S.t=clamp(S.t);S.m=clamp(S.m);S.p=clamp(S.p);L=L.map(clamp);bars();if($('prog'))$('prog').innerHTML=fileHtml();
document.querySelectorAll('.act').forEach(b=>b.disabled=true);
$('restext').innerHTML=`<b>YOU CHOSE: ${a[0]}</b><br>${verdict}${obj.length?`<br><span class="ob">${obj.join(', ')} will remember that you overruled them.</span>`:''}`;
log(px?a[0]:a[0]+(o[2]===i&&!to?' (directive accepted)':' (directive rejected)'),o[2]===i||px?'ok':'bad');$('res').classList.remove('hidden');
RIP.forEach(r=>{if(!used[r.k]&&r.when()){used[r.k]=1;pend.push(JSON.parse(JSON.stringify(r.e)));log('NEW INCIDENT QUEUED: '+r.e[1],'bad')}});
const f=C.grace?null:S.r>=100?'war':(L[WH]<=0&&C.rank<8)?'fired':S.p<=0?'panic':L[PEN]<=0?'coup':null;
if(f)$('restext').insertAdjacentHTML('beforeend',`<br><b>${SB[f][0]}</b>: ${SB[f][1]}`);$('next').onclick=()=>{if(f)setback(f);after()};$('next').textContent='CONTINUE ▶'}
function final(){const n=Math.max(1,C.dec);if(S.r>=70)return'brink';if(S.t>=70&&S.r<=35&&obeyed>=1&&defied>=1)return'light';if(obeyed>=n*.9)return'soldier';if(defied>=n*.6)return'maverick';if(S.m>=70&&S.t<45)return'fortress';if(S.t>=60&&S.r<45)return'thaw';return'cold'}
function finish(k){clearInterval(timer);clearInterval(wt);clearInterval(ck);endCareer(k);$('sim').classList.add('hidden');$('end').classList.remove('hidden');const e=END[k];$('et').textContent=e[0];$('et').style.color=e[1];$('ex').textContent=e[2];
$('es').innerHTML=`<div>WAR RISK<b>${S.r}%</b></div><div>CONCORD TRUST<b>${S.t}%</b></div><div>READINESS<b>${S.m}%</b></div><div>PUBLIC<b>${S.p}%</b></div><div>ORDERS OBEYED<b>${obeyed}</b></div><div>ORDERS DEFIED<b>${defied}</b></div>`+hallHtml()}


/* ===== CAREER LAYER: 1947-1991, persistence, idle time, agency simulation ===== */
const MON=['JANUARY','FEBRUARY','MARCH','APRIL','MAY','JUNE','JULY','AUGUST','SEPTEMBER','OCTOBER','NOVEMBER','DECEMBER'];
const DATES=[[1983,10],[1983,11],[1984,3],[1985,6],[1986,10],[1987,5],[1988,4],[1989,11],[1990,10],[1991,12]];E.forEach((e,i)=>{e[8]=DATES[i];e[9]='sf'});[...E,...SF_EARLY].forEach(e=>{const r=RENAME[e[1]];if(r){e[1]=r.t||e[1];if(r.b)e[2]=r.b;if(r.f)e[3]=r.f}});
const SCH=[...FICT,...SF_EARLY,...E].sort((a,b)=>a[8][0]*12+a[8][1]-b[8][0]*12-b[8][1]);
const MIN=[[PEN,'PENTAGON BUDGET REQUEST','The Joint Chiefs want your endorsement for a large budget increase.','Endorse the increase.',[3,-3,6,-2],[-1,1,-3,1]],[NOR,'RADAR MODERNIZATION','NORAD asks you to back a radar upgrade.','Back the upgrade.',[-3,0,4,-1],[3,0,-3,1]],[CIA,'COVERT PROPOSAL','The Agency wants approval for an operation abroad.','Approve the operation.',[4,-5,2,0],[-1,1,0,-1]],[STA,'ALLIED CONSULTATION','State asks you to join a delicate allied consultation.','Attend the consultation.',[-3,4,0,-1],[1,-3,0,1]],[WH,'LEAK INQUIRY','The White House wants your staff records for a leak inquiry.','Hand over the records.',[0,0,-2,3],[0,0,2,-3]]];
const minor=()=>{const m=MIN[Math.floor(Math.random()*5)];return[MON[C.m-1].slice(0,3)+' '+C.y,m[1],m[2],'ROUTINE TRAFFIC: Not every decision is a crisis, but every decision is remembered.',[m[0],m[3],0],[],[WIRE[Math.floor(Math.random()*6)],0,0],[['COMPLY',m[3],...m[4]],['REFUSE','Decline the request.',...m[5]],['DELEGATE TO STAFF','Let staff handle it quietly.',0,0,0,0]]]};
const PROG=[['EARLY-WARNING GRID','Better sensors: readiness rises, false alarms fall.',30,'m',1],['HUMINT NETWORKS','Agents inside the bloc: war risk eases.',40,'r',-1],['DIPLOMATIC CORPS','Back-channels to Moscow: trust builds.',35,'t',1],['PUBLIC AFFAIRS OFFICE','Steadies the public mood.',25,'p',1]];
const CONS=[['The Joint Chiefs note your cooperation. Doors open at the Pentagon.','The Joint Chiefs note your refusal. Generals begin questioning your judgment behind closed doors.'],['NORAD commanders decide your office can be trusted with sharper data.','NORAD stops copying your office on routine warning traffic.'],['The Agency shares a protected source with your office.','The Agency decides you are a risk. Your office is quietly compartmented.'],['State credits you in allied cables. Diplomats return your calls.','State tells the allies your office is unpredictable.'],['The President\'s staff starts describing you as dependable.','The Chief of Staff stops returning your calls. Your name comes up in a review.']];
const FXLO=[['The Pentagon slow-walks your requests and leaks its objections to the press.',0,0,-4,-3],['NORAD stops sharing raw sensor data. Warning quality degrades.',3,0,-3,0],['The Agency withholds a source report. You learn about a Soviet move from the newspaper.',3,-3,0,0],['State freezes you out of allied consultations. Allies drift away from your positions.',0,-4,0,-2],['The White House cuts your discretionary budget and leaks that you are under review.',0,0,0,-4]],FXHI=[['The Pentagon fast-tracks your priorities and shares war-plan updates.',-2,0,4,0],['NORAD gives you early access to refined tracking. False alarms drop.',-3,0,0,0],['A well-placed source gives you a clean read on Moscow\'s intentions.',-3,3,0,0],['State delivers an allied statement backing your position.',0,4,0,3],['The White House approves a supplemental budget for your office.',0,0,0,2]];
const tier=v=>v>=75?'ALLIED':v>=50?'SUPPORTIVE':v>=30?'WARY':v>=15?'HOSTILE':'BREAKING',cons=(a,d)=>CONS[a][d>0?0:1]+' ['+AG[a]+': '+tier(L[a]).toLowerCase()+']';
let C=null,pend=[],FEED=[],ck,MS=15,spd=1,lastSave=0;
const SOFT=e=>['pers','brief','life','prop'].includes(e[9]),major=e=>e[9]==='sf'||(!e[9]&&e[5].length>0);
const KIND=e=>major(e)?'PRIORITY':({pers:'PERSONNEL',brief:'BRIEFING',life:'PERSONAL',prop:'PROPOSAL'})[e[9]]||'DIRECTIVE';
const rel=(a,d)=>(a===WH?'EXECUTIVE CONFIDENCE':AG[a])+': '+(d>0?'+':'−')+Math.abs(d);
const SHORT=['Analyst','Officer','Deputy Director','Coordinator','Deputy Director','Director','Deputy Director General','Director General','Chair','Supreme Director'];
const me=()=>SHORT[C.rank]+' '+C.name,lead=l=>l.filter(x=>x[0]<=C.y).pop()[1],eraName=()=>ERAS.filter(x=>x[0]<=C.y).pop()[1],R=()=>Math.random(),pick=a=>a[Math.floor(R()*a.length)];
const SUR=['Reyes','Okafor','Lindqvist','Hartmann','Nakamura','Bellamy','Castellanos','Dvorak','Mbeki','Sutherland','Whitcombe','Aldana','Moreau','Ibsen','Kowalski','Haddad'],TT=['Col.','Maj.','Dr.','Amb.','Chief'];
const newPl=()=>{const u=SUR.slice().sort(()=>R()-.5);return{eng:false,kids:0,wb:60,fit:65,fitHide:0,ft:2,pn:null,pa:0,pb:0,pm:0,hid:false,mar:false,col:AG.map((x,a)=>({n:TT[a]+' '+'ABCDEFGHJKLMNPRST'[Math.floor(R()*17)]+'. '+u[a],a,b:10+Math.floor(R()*15),awards:[['Bronze Service Star','Meritorious Watch Citation','Joint Operations Ribbon','Strategic Liaison Medal'][a%4],['Cold Front Commendation','Distinguished Analyst Cross','Embassy Security Badge','Defense Readiness Clasp'][(a+1)%4]]}))}};
function mode(m){$('deskp').classList.toggle('hidden',m!=='desk');document.querySelector('.paper').style.display=$('adv').parentNode.style.display=m==='desk'?'none':'';$('crisis').classList.toggle('hidden',m!=='crisis');if(m==='desk'){desk.k=desk.k1=null;desk()}}
const ev=(kind,title,brief,fact,acts,reps,code,wb,extra)=>[MON[C.m-1].slice(0,3)+' '+C.y,title,brief,fact,[WH,'',0],[],['',0,0],acts,[C.y,C.m],kind,reps,code,extra,wb];
function addCycle(){const k=SCH.cyc=(SCH.cyc||0)+1;FICT.forEach(e=>{const c=JSON.parse(JSON.stringify(e));c[8][0]+=45*k;c[0]=MON[c[8][1]-1].slice(0,3)+' '+c[8][0];c[2]='THE STANDOFF CONTINUES. '+c[2];SCH.push(c)})}
function personnel(){const rep=Math.round(C.rep),rate=rep>=350?'EXCEPTIONAL':rep>=250?'STRONG':rep>=150?'SATISFACTORY':rep>=75?'MARGINAL':'UNSATISFACTORY',nx=RANKS[C.rank+1];C.rev.push([MON[C.m-1].slice(0,3),rate]);
 pend.push(ev('pers','ANNUAL PERFORMANCE REVIEW',`MEMORANDUM FOR THE RECORD. Subject: ${me()}. Rating for the prior period: ${rate}. The reviewing officer ${rep>=250?'commends your judgment under pressure':rep>=150?'records mixed results':'questions your fitness for the post'}.${C.pl.fitFailed?' FITNESS NOTE: Subject failed the agency physical fitness evaluation during this review period.':''} Interagency comments: ${AG.map((n,i)=>n+' '+tier(L[i]).toLowerCase()).join(', ')}.`,'Reviews follow you. Promotion depends on results, relationships and timing.',[['ACKNOWLEDGE AND SIGN','Enter the review in your file.',0,0,0,0],['SUBMIT A REBUTTAL','Contest the findings. It helps only if the record supports you.',0,0,0,0]],[0,rep>=150?-3:3],'rev'));
 if(nx&&rep>=nx.n&&!pend.some(e=>e[11]==='promo'))pend.push(ev('pers','PROMOTION NOTICE',`The Director of Central Intelligence approves your advancement to ${nx.t}, effective immediately. Wider access and authority over escalatory options follow.`,'Rank brings authority, and every decision is judged against it.',[['ACCEPT THE POSITION','Take the new post.',0,0,0,0],['REQUEST A DELAY','Stay in grade another period.',0,0,0,0]],[3,-2],'promo'));
 else if(nx&&rep<nx.n&&R()<.5)log(`You were passed over for ${nx.t}. Reputation ${rep}, needed ${nx.n}.`,'bad');
 if(C.rank>0&&rep<20)pend.push(ev('pers','REASSIGNMENT ORDER',`Following repeated unsatisfactory reviews, ${me()} is reassigned to a lower grade. You may appeal to the Director of Central Intelligence.`,'Appeals succeed more often when the White House still trusts you.',[['ACCEPT REASSIGNMENT','Take the lower grade.',0,0,0,0],['APPEAL','Argue your case.',0,0,0,0]],[0,0],'demo'))}
function checkPromo(){if(!C)return;const rep=Math.round(C.rep),nx=RANKS[C.rank+1];if(nx&&rep>=nx.n&&!pend.some(e=>e[11]==='promo')){pend.push(ev('pers','PROMOTION NOTICE',`The Director of Central Intelligence approves your advancement to ${nx.t}, effective immediately. Wider access and authority over escalatory options follow.`,'Rank brings authority, and every decision is judged against it.',[['ACCEPT THE POSITION','Take the new post.',0,0,0,0],['REQUEST A DELAY','Stay in grade another period.',0,0,0,0]],[3,-2],'promo'))}}
function persAct(e,i,to){const k=e[9],P=C.pl;C.fl[e[1]]=i;if((SCI[e[1]]||[]).includes(i))C.sci++;
 if(!SOFT(e)){const a=e[7][i];C.rep=clampRep(C.rep+Math.max(-6,Math.min(6,-a[2]*.35+a[3]*.25))+(a[0]==='DELEGATE TO STAFF'?0:!to&&e[4][2]===i?1:-1));if(major(e))P.wb=clamp(P.wb-2);C.w.mil=clamp(C.w.mil+a[4]*.5);C.w.su=clamp(C.w.su+a[3]*.3-(a[2]>8?2:0));C.w.us=clamp(C.w.us+a[5]*.3);if(e[11]==='cp')extraAct(e,i,'cp');if(a[6]){C.sc.heat=clamp(C.sc.heat+a[6]);C.sc.cause=a[7]==='N'?'ordering a nuclear strike without authorization':a[0].toLowerCase();if(a[7]==='N'){pend.push(scanEv());log('An emergency inquiry opens into an unauthorized strike.','bad')}}return}
 if(k==='brief'){C.rep=clampRep(C.rep+1);C.read=(C.read||0)+1;return}
 if(k==='prop'){propAct(e,i);return}if(e[10])C.rep=clampRep(C.rep+e[10][i]);if(e[13])P.wb=clamp(P.wb+e[13][i]);const c=e[11];
 if(c==='promo'&&i===0){const pr=C.rank;C.rank++;C.hist.push([MON[C.m-1].slice(0,3),'Promoted to '+RANKS[C.rank].t]);syncRosterRank(pr);log('PROMOTED: '+RANKS[C.rank].t,'ok')}
 if(c==='demo'){if(i===0||R()>.35+(L[WH]>60?.25:0)){C.rank=Math.max(0,C.rank-1);C.rep=40;C.hist.push([MON[C.m-1].slice(0,3),'Reassigned to '+RANKS[C.rank].t]);log('REASSIGNED: '+RANKS[C.rank].t,'bad')}else{C.rep=35;log('Your appeal is granted. You keep your post on probation.','ok')}}
 if(c==='rel'){const o=P.col[e[12]];if(i===2){o.b=Math.max(0,o.b-10)}else{P.pn=o.n;P.pa=o.a;P.pb=Math.max(40,o.b);P.pm=0;P.hid=i===1;if(i===0)L[o.a]=clamp(L[o.a]+4);log('You are now seeing '+o.n+' of '+AG[o.a]+'.','ok')}}
 if(c==='sec'){L[P.pa]=clamp(L[P.pa]-(i===1?10:3));P.hid=false}extraAct(e,i,c)}
function expire(e){const k=e[9];if(k==='pers'){if(e[11]==='promo'){C.rank++;C.hist.push([MON[C.m-1].slice(0,3),'Promoted to '+RANKS[C.rank].t])}else if(e[11]==='demo'){C.rank=Math.max(0,C.rank-1);C.rep=40;C.hist.push([MON[C.m-1].slice(0,3),'Reassigned to '+RANKS[C.rank].t])}else if(e[11]==='sec'){L[C.pl.pa]=clamp(L[C.pl.pa]-4);C.rep=clampRep(C.rep-4);C.pl.hid=false}else if(e[11]==='scan'){oust(2,'scandal')}else if(e[11]==='pet'){oust(1,'staff no-confidence vote')}}else if(k==='prop'){const s=C.of.st.find(x=>x.n===e[12].s);if(s)s.l=clamp(s.l-6)}else if(!k){C.rep=clampRep(C.rep-1);log('Staff handled "'+e[1]+'" in your absence.')}}
function worldSim(){const w=C.w;w.mil+=R()<.3?(S.m>w.mil?1:-1):0;w.eco+=R()<.25?(w.mil>60?1:-1):0;w.us+=R()<.2?((w.eco>65||S.p<35)?-1:1):0;w.su+=R()<.25?((S.r>60||w.eco>60)?-1:(S.t>55?1:0)):0;if(C.y>=1975&&R()<.04)w.su--;
 if(w.eco>70&&R()<.3)S.p--;if(w.su<30&&R()<.15)S.r++;if(w.us<30&&R()<.2)L[WH]--;for(const k in w)w[k]=clamp(w[k]);
 const ld=lead(US_L)+'/'+lead(SU_L);if(C.ld&&C.ld!==ld){log('LEADERSHIP CHANGE: Washington '+lead(US_L)+', Moscow '+lead(SU_L)+'.');w.su=clamp(w.su-2)}C.ld=ld}
function setback(k){const s=SB[k];if(k==='war'){S.r=55;S.t=Math.max(10,S.t-10);C.rep-=12;L=L.map(v=>v-8)}if(k==='fired'){C.rank=Math.max(0,C.rank-2);C.rep=35;L[WH]=40}if(k==='panic'){S.p=30;C.rep-=15}if(k==='coup'){L[PEN]=35;C.rep-=15;S.m=Math.min(100,S.m+15)}
 S.r=clamp(S.r);S.t=clamp(S.t);S.m=clamp(S.m);S.p=clamp(S.p);C.rep=clampRep(C.rep);L=L.map(clamp);C.hist.push([MON[C.m-1].slice(0,3),s[0]]);C.grace=12;log(s[0]+': '+s[1],'bad')}
function month(){C.m++;if(C.m>12){C.m=1;C.y++}const P=C.pl;worldSim();officeMonth();if(C.m===1)personnel();else checkPromo();
 C.bud+=Math.round((3+S.p/25+L[WH]/25)*(1+C.rank*.25));
 PROG.forEach((p,i)=>{if(R()<.18*C.pg[i])S[p[3]]+=p[4]});if(S.p<50&&S.r<60&&R()<.3)S.p++;if(S.t<35&&R()<.3)S.r++;if(S.t>60&&R()<.3)S.r--;
 AG.forEach((n,i)=>{if(R()>.12)return;const lo=L[i]<30,hi=L[i]>75;if(!lo&&!hi)return;const t=(lo?FXLO:FXHI)[i];log(t[0],lo?'bad':'ok');S.r+=t[1];S.t+=t[2];S.m+=t[3];S.p+=t[4];if(i===WH)C.bud=Math.max(0,C.bud+(lo?-10:15))});
 const ftCap=C.rank>=8?5:C.rank>=5?4:3,ftGain=C.rank>=7?2:1;P.ft=Math.min(ftCap,P.ft+ftGain); C.awards=C.awards||[];const addAw=n=>{if(!C.awards.includes(n)){C.awards.push(n);log('AWARD EARNED: '+n+'!','ok')}};
 if(C.dec>=5)addAw('Watchtower Service Medal');if(C.dec>=15)addAw('Veteran Operations Cross');if(C.of.pr>=10)addAw('Bureaucratic Excellence Ribbon');if(C.pl.fit>=80)addAw('Peak Readiness Badge');if(C.rank>=3)addAw('Executive Security Clasp');if(C.rank>=6)addAw('Joint Command Star');if(C.rank>=8)addAw('Grand Order of the Shield');if(C.sci>=5)addAw('Observatory Laureate Pin');if(obeyed>=8)addAw('Distinguished Loyalty Medal');if(defied>=5)addAw('Independent Judgment Star');P.wb=clamp(P.wb+(P.pn?1:0)+(P.mar?1:0)-(S.r>70?2:0)+(P.wb<50&&R()<.5?1:0));if(C.grace)C.grace--;
 if(P.pn){P.pm++;checkFitnessDiscoveryInDating();if(!P.mar||R()<.3)P.pb--;if(P.mar&&P.pb<15)P.pb=15;if(P.pb<=0){log(P.pn+' ends the relationship. Work left too little room for it.','bad');P.wb=clamp(P.wb-12);P.pn=null;P.mar=false;P.eng=false}}
 if(P.wb<25&&R()<.3)C.rep=clampRep(C.rep-1);else if(P.wb>75&&R()<.3)C.rep=clampRep(C.rep+1);
 if(P.pn&&P.hid&&R()<.02)pend.push(ev('pers','SECURITY REVIEW',`Security asks about an unreported relationship with ${P.pn}. Cleared personnel must report close relationships.`,'Clearance rules exist because relationships can be pressure points.',[['COOPERATE AND DISCLOSE','Admit the omission.',0,0,0,0],['DENY EVERYTHING','Hold your story.',0,0,0,0]],[-4,-10],'sec'));
 if(P.wb<25&&R()<.08)pend.push(lifeEv(BURN));else if(R()<.1)pend.push(lifeEv(pick(LIFE)));
 const av=BR.filter(b=>b[0]<=C.y&&!C.seen.includes(b[1]));C.tb=['WIRE SUMMARY',S.r>65?'Alert indicators are elevated across all theaters.':C.w.su<35?'Reports from Moscow suggest internal strain.':pick(NEWS)];if(R()<.22){C.tb=['OVERHEARD IN THE CANTEEN',LORE[C.ln%LORE.length]];C.ln++;C.lore=C.ln}
 if(R()<.15){const b=av.length&&R()<.7?av[0]:null;if(b){C.seen.push(b[1]);C.tb=[b[1],b[2]];pend.push(ev('brief',b[1],`${me()}: ${b[2]}`,'Briefings like this are written to sound impressive, and the physics in them is real.',[['FILE THE BRIEFING','Read and file.',0,0,0,0]],[1],''))}}
 pend.forEach(e=>{if(!major(e))e[14]=(e[14]||0)+1});pend=pend.filter(e=>{if(major(e)||e[14]<(e[9]==='brief'?18:6))return true;if(e[9]==='brief')C.seen=C.seen.filter(t=>t!==e[1]);else expire(e);return false});
 while(C.ni>=SCH.length)addCycle();C.cyc=SCH.cyc||0;
 while(C.ni<SCH.length&&SCH[C.ni][8][0]*12+SCH[C.ni][8][1]<=C.y*12+C.m)pend.push(JSON.parse(JSON.stringify(SCH[C.ni++])));
 if(--C.mc<=0){C.mc=6+Math.floor(R()*5);pend.push(minor())}

 if(C.rank>=4&&R()<0.22&&pend.filter(e=>e[11]==='task').length<2){
  const tasks=[
   ['INTER-DESK DISPUTE','Two division heads are arguing over who owns the morning satellite brief. Both want your signature.',[['BACK THE PENTAGON DESK','Grant them lead control.',0,0,0,0],['BACK THE ANALYSTS','Keep the brief independent.',0,0,0,0],['SPLIT THE TASKING','Make both desks share the file.',0,0,0,0]],[2,3,4],'task'],
   ['QUESTIONABLE PROPOSAL','A junior deputy pitches replacing half the radar backup line with painted plywood decoys to save money.',[['VETO THE PITCH','Kill it before it reaches the press.',0,0,0,0],['SEND IT TO REVIEW','Let a committee bury it politely.',0,0,0,0]],[4,1],'task'],
   ['VISITING SENATOR REQUEST','A senior senator asks for a private tour of your wing and a sneak peek at next quarter’s budget memo.',[['HOST THE TOUR','Welcome them warmly and keep it clean.',0,0,0,0],['DECLINE POLITELY','Cite active security protocols.',0,0,0,0]],[3,1],'task'],
   ['DISCRETIONARY VOUCHER AUDIT','Accounting flags three missing travel receipts from last quarter’s overseas cables.',[['RUN A QUICK AUDIT','Clean up the books and reclaim funds.',0,0,0,0],['WAIVE THE REVIEW','Sign off and move on.',0,0,0,0]],[3,-2],'task']
  ];
  const tk=pick(tasks);
  pend.push(ev('pers',tk[0],tk[1],'Day-to-day leadership is built on dozens of quiet calls between major crises.',tk[2],tk[3],tk[4]));
 }

 L=L.map(v=>v<50&&R()<.4?v+2:v);S.r=clamp(S.r);S.t=clamp(S.t);S.m=clamp(S.m);S.p=clamp(S.p);L=L.map(clamp);C.rep=clampRep(C.rep);
 const f=C.grace?null:S.r>=100?'war':(L[WH]<=0&&C.rank<8)?'fired':S.p<=0?'panic':L[PEN]<=0?'coup':null;if(f)setback(f)}
const lifeEv=x=>ev('life',x[0],x[1],x[2],x[3].map(a=>a.slice(0,6)),x[3].map(a=>a[6]),'',x[3].map(a=>a[7]));
const tierDesc=o=>({'ARCHITECT OF PEACE':1}[o]);
function outcome(){if(C.rep<20&&C.dec>5)return'DISGRACED DIRECTOR';if(S.r>=70)return'LAST ALERT';if(C.sci>=8)return'SCIENTIFIC LEGACY';if(C.rank>=4&&S.r<40&&S.t>=55)return'ARCHITECT OF PEACE';if(S.m>=60&&S.t<50)return'IRON DIRECTOR';return'UNSEEN HAND'}
const starfall=()=>C.y<1955?'No file has been opened.':C.y<1983?`A classified compact-object project is taking shape. Briefings read: ${C.read||0}.`:C.y<1987?'The 1983 crisis is on the record. The aftermath is still being argued over.':(C.sci>=8?LEG[0]:C.sci>=4?LEG[1]:LEG[2]);
function record(){const t=outcome();return `<p><b style="color:var(--a)">REPUTATION: ${t}</b><br>${OUT[t]}</p><p>Grade: ${RANKS[C.rank].t}. Reputation ${C.rep}/500. Decisions ${C.dec}. Directives accepted ${obeyed}, rejected ${defied}.<br>Career: ${C.hist.length?C.hist.slice(-6).map(h=>h[0]+' '+h[1]).join('; '):'no changes of grade yet'}.<br>Relations: ${AG.map((n,i)=>n+' '+tier(L[i])).join(' · ')}.<br>World: United States ${C.w.us>=55?'stable':'strained'}; Soviet ${C.w.su<=25?'near collapse':C.w.su<=55?'under strain':'stable'}.<br>Legal exposure: ${expBand(C.sc.heat)}. Prestige: ${C.of.pr}.<br>STARFALL: ${starfall()}</p>`}
function fileHtml(){if(!C)return'';const nx=RANKS[C.rank+1],l=C.rev[C.rev.length-1];return `<p><b>${C.name.toUpperCase()}</b><br>${RANKS[C.rank].t}<br>Reputation: ${C.rep}/500${nx?`<br>Next: ${nx.t} (reputation ${nx.n}+)`:''}${l?`<br>Last review (${l[0]}): ${l[1]}`:''}<br>Directives accepted ${obeyed} · rejected ${defied}${C.rank>=8?'<br>You outrank the President on security matters.':C.rank>=6?'<br>You hold nuclear release authority.':''}</p>`}
const inboxHtml=()=>pend.length?pend.map((e,i)=>`<div class="ib ${major(e)?'pri':''}"><span class="kd">${KIND(e)}</span><b>${e[1]}</b><span class="mut">${e[0]}</span><button onclick="openItem(${i})">OPEN</button></div>`).join(''):'<p class="mut" style="margin:10px 12px">Nothing waiting. The next cable arrives with the clock.</p>';
function progs(){$('pgs').innerHTML='';PROG.forEach((p,i)=>{const lv=C.pg[i],cost=p[2]*(lv+1),b=document.createElement('button');b.className='act';b.disabled=lv>=5||C.bud<cost;b.innerHTML=`<b>${p[0]} · L${lv}</b><p>${p[1]}</p><span class="tag">${lv>=5?'MAX LEVEL':'UPGRADE $'+cost+'M'}</span>`;b.onclick=()=>{C.bud-=cost;C.pg[i]++;log(p[0]+' funded.','ok');desk.k=null;desk();save()};$('pgs').appendChild(b)})}
function desk(){if(!C)return;const mj=pend.some(major);$('dtitle').textContent=MON[C.m-1];$('dyear').textContent=me().toUpperCase();$('dbud').textContent='$'+C.bud+'M';$('dprog').style.width=(C.prog/MS*100)+'%';
 $('dstat').textContent=mj?'CLOCK STOPPED: priority traffic needs your decision.':`Era: ${eraName()}. Administration: ${C.pres||lead(US_L)}. Presidium: ${lead(SU_L)}.`;
 $('tb').innerHTML=`<small>${C.tb[0]}</small><p>${C.tb[1]}</p>`;const k1=pend.map(e=>e[1]).join('|');if(desk.k1!==k1){desk.k1=k1;$('inbox').innerHTML=inboxHtml()}
 document.title=mj?'● PRIORITY // STARFALL: DEFCON 0':'STARFALL: DEFCON 0';const k=[C.bud,C.pg,JSON.stringify(C.pl),JSON.stringify(C.of),C.sc.heat,C.rank,C.rep,S.r,S.t,C.dec,JSON.stringify(C.scene),JSON.stringify(C.protege),C.bldgLv,(C.decrees||[]).length,(C.awards||[]).length,(C.officials||[]).map(o=>o.plotting?1:0).join(''),C.customDept,(C.worldFeed||[]).length,C.summits,C.serverId,C.theater,JSON.stringify(C.wargame),C.sfClimax,(C.monuments||[]).length,(C.theaterLog||[]).length,C.pl.fitFailed?1:0,JSON.stringify(C.juggle),JSON.stringify(C.battle),C.gender,C.outfit,C.outfitFit,C.outfitModesty,JSON.stringify(C.campus),C.groundsTech].join();if(desk.k!==k){desk.k=k;
 try{syncAscension()}catch(e){console.error('syncAscension:',e)}
 try{if($('sw-box'))$('sw-box').innerHTML=swHtml()}catch(e){console.error('sw-box:',e)}
 try{if($('scene-box'))$('scene-box').innerHTML=sceneHtml()}catch(e){console.error('scene-box:',e)}
 try{if($('tmap'))$('tmap').innerHTML=tmapHtml()}catch(e){console.error('tmap:',e)}
 try{progs()}catch(e){console.error('progs:',e)}
 try{$('of').innerHTML=ofHtml()+v12Html()}catch(e){console.error('of:',e)}
 try{$('pl').innerHTML=plHtml()}catch(e){console.error('pl:',e)}
 try{$('rec').innerHTML=record()}catch(e){console.error('rec:',e)}}$('prog').innerHTML=fileHtml();bars()}
function openItem(i){const e=pend.splice(i,1)[0];
 if(e[1]==='THE SIGNAL FROM DEEP SPACE'&&C.fl['THE WARNING-NET LINK']===0){e[2]+=` The live feed you approved in 1982 is now part of the problem, ${C.name}.`;S.r=clamp(S.r+4)}
 if(C.lore>=4&&['THE SIGNAL FROM DEEP SPACE','THE INSPIRAL','THE WARNING-NET LINK','THE SIGNAL INTENSIFIES'].includes(e[1])){e[2]+=' Something you overheard in the canteen makes the pattern click for you.';S.r=clamp(S.r-3)}
 if(major(e)&&e[11]!=='cp'){e[5].forEach(x=>{if(L[x[0]]<30)x[2]='[WITHHELD: relations too strained for candid advice]'});const best=e[5].map(x=>x[0]).find(g=>L[g]>=70);if(best!==undefined&&e[7].length<4)e[7].push([AG[best]+' BACK-CHANNEL','Use your standing with '+AG[best]+' to broker a quiet solution.',-5,3,0,-1]);if(R()<.6)e[7].push(pick(ILLICIT).slice());if(R()<.45)e[7].push(['POLITICAL GRANDSTANDING','Spin the crisis to boost your own political standing, even if it rattles Moscow.',5,-5,0,5,18]);if(C.rank>=6&&R()<.7)e[7].push(['LIMITED DEMONSTRATION STRIKE','Order a limited nuclear strike on an empty test range without waiting for authorization.',22,-18,8,4,45,'N']);if(C.rank>=8&&R()<.7)e[7].push(['FULL STRIKE ORDER','Use your own authority to order a large strike. No one can stop you in time.',45,-30,12,-10,60,'N'])}
 Q=[e];step=0;mode('crisis');render()}
function after(){mode('desk');save()}
function launch(){['boot','end'].forEach(i=>$(i).classList.add('hidden'));$('sim').classList.remove('hidden');$('feed').innerHTML='';FEED.slice().reverse().forEach(f=>{const p=document.createElement('p');p.textContent=f[0];if(f[1])p.className=f[1];$('feed').prepend(p)});clearInterval(wt);wt=setInterval(()=>{const m=S.r>50?WIRE2:WIRE;wire(m[Math.floor(R()*6)],S.r>50?'bad':'')},5000);try{mode('desk')}catch(err){console.error('Launch desk error:',err);$('deskp').classList.remove('hidden');$('crisis').classList.add('hidden')}clearInterval(ck);
 ck=setInterval(()=>{if(!C||!$('crisis').classList.contains('hidden'))return;if(!pend.some(major)){C.prog+=spd;if(C.prog>=MS){C.prog=0;month()}}if(C)desk();if(C&&Date.now()-lastSave>5000)save()},1000)}
function begin(name,code,gender){const nepo=(code||'').trim().toUpperCase()==='STARFALL-NEPO';C={name:name.trim()||'Anonymous',gender:gender||'male',nepo,awards:nepo?['Distinguished Family Crest','Legacy Fast-Track Ribbon']:[],fronts:newFronts(),officials:newOfficials(),protege:null,bldgLv:0,decrees:[],scene:null,warheads:0,monuments:[],summitBlackmail:null,juggle:null,battle:null,customDept:'',sharedDir:[],worldFeed:newWorldFeed(),summits:0,twistCd:0,y:1947,m:1,ni:0,bud:40,pg:[0,0,0,0],dec:0,mc:5,prog:0,rank:nepo?9:0,rep:nepo?490:0,w:{us:60,su:55,eco:35,mil:40},fl:{},sci:0,hist:[],rev:[],ld:'',cyc:0,read:0,seen:[],tb:['WIRE SUMMARY','Your first day at the Joint Strategic Analysis Center.'],pl:newPl(),of:{st:[],sub:[],pr:0,init:0},sc:{heat:0,cause:''},ln:0,lore:0,pres:''};S={r:25,t:40,m:40,p:50};L=[60,50,50,50,70];defied=0;obeyed=0;used={};pend=[];FEED=[];launch();log(nepo?`CLEARANCE OVERRIDE ACCEPTED: Family ties secure your immediate appointment as ${RANKS[9].t}, ${C.name}.`:`The Joint Strategic Analysis Center opens its doors. Welcome, ${C.name}.`,nepo?'ok':'');save();
$('boot').classList.add('hidden');$('sim').classList.remove('hidden');$('deskp').classList.remove('hidden');$('crisis').classList.add('hidden');}
$('start').onclick=()=>begin($('nm').value,$('cheat')?$('cheat').value:'',$('gender')?$('gender').value:'male');$('cont').onclick=resume;$('spd').onclick=()=>{spd=spd===1?4:spd===4?12:1;$('spd').textContent='TIME ×'+spd};
if(localStorage.getItem('sf_save')){$('cont').classList.remove('hidden');try{$('nm').value=JSON.parse(localStorage.getItem('sf_save')).C.name}catch(e){}}

/* ===== v6: proposals & staff, deeper relationships, scandal ===== */
const expBand=h=>h<15?'LOW':h<40?'MODERATE':h<70?'HIGH':'SEVERE',stage=()=>{const P=C.pl;return P.mar?3:P.eng?2:(P.pm>=6&&P.pb>=60)?1:0};
const mkStaff=()=>({n:'ABCDEFGHJKLMNPRST'[Math.floor(R()*17)]+'. '+pick(SUR),k:35+Math.floor(R()*45),l:55});
const applyFx=f=>{S.r+=f[0];S.t+=f[1];S.m+=f[2];S.p+=f[3]};
function oust(n,why){const pr=C.rank;C.rank=Math.max(0,C.rank-n);C.rep=25;S.p=clamp(S.p-10);L[WH]=clamp(L[WH]-20);C.sc.heat=15;C.grace=12;C.hist.push([MON[C.m-1].slice(0,3),'Ousted: '+why]);syncRosterRank(pr);if($('prog'))$('prog').innerHTML=fileHtml();log('OUSTED: '+why+'. You are moved to '+RANKS[C.rank].t+'.','bad')}
function submitProp(i){const O=C.of,t=PROPOSALS[i];if(O.sub.length>=2){log('You already have two proposals under review.');return}if(C.bud<t.c){log('Insufficient budget for that proposal.');return}C.bud-=t.c;O.sub.push({t:i,m:2+Math.floor(R()*2)});log('You submit "'+t.n+'" to your superior.');desk.k=null;desk();save()}
function hire(){if(C.bud<20||C.of.st.length>=6){log(C.of.st.length>=6?'Your office is full.':'Insufficient budget to hire.');return}C.bud-=20;const s=mkStaff();C.of.st.push(s);log('You hire '+s.n+'.','ok');desk.k=null;desk();save()}
function coach(i){const s=C.of.st[i];if(!s||C.bud<5){log('Insufficient budget for coaching.');return}C.bud-=5;s.l=clamp(s.l+8);s.k=Math.min(95,s.k+2);log('You spend time coaching '+s.n+'. Morale and skill improve.','ok');desk.k=null;desk();save()}
function fire(i){const s=C.of.st[i];if(!s)return;C.of.st.splice(i,1);C.of.st.forEach(x=>x.l=clamp(x.l-4));log('You dismiss '+s.n+'. The rest of the office notices.','bad');if(R()<.2+(s.l<30?.2:0)){C.sc.heat=clamp(C.sc.heat+10);C.sc.cause='retaliating against staff';log(s.n+' talks to a reporter about your management style.','bad')}desk.k=null;desk();save()}
function ofHtml(){const O=C.of;let h;
 if(C.rank<3){h=`<p class="mut" style="margin:6px 12px">Submit proposals to your superiors to build prestige. Prestige: <b>${O.pr}</b>. Under review: ${O.sub.length}/2. Approval depends on your reputation and on the agency involved.</p>`;PROPOSALS.forEach((t,i)=>{h+=`<div class="ib"><b>${t.n}</b><span class="mut">$${t.c}M · ${t.x}</span><button onclick="submitProp(${i})">SUBMIT</button></div>`});O.sub.forEach(x=>h+=`<div class="ib"><span class="kd">UNDER REVIEW</span><b>${PROPOSALS[x.t].n}</b><span class="mut">${x.m} mo.</span></div>`);
 h+=`<p class="mut" style="margin:8px 12px 4px"><b>JUNIOR DESK ACTIONS</b> — Build momentum before Rank 3:</p>`;
 h+=`<div class="ib"><b>Parse Raw Intercepts</b><span class="mut">+4 Rep, +1 Science, -2% Wellbeing</span><button onclick="juniorAct('intercept')">ANALYZE</button></div>`;
 h+=`<div class="ib"><b>Network in the Canteen</b><span class="mut">+4 Random Agency Standing, +1 Rumor</span><button onclick="juniorAct('canteen')">MINGLE</button></div>`;
 h+=`<div class="ib"><b>File Overtime Memos</b><span class="mut">+$8M Budget, +2 Rep, -5% Wellbeing</span><button onclick="juniorAct('overtime')">WORK LATE</button></div>`;
 return h}
 h=`<p class="mut" style="margin:6px 12px">Review staff proposals in your inbox and manage your team. Prestige: <b>${O.pr}</b>. Salaries cost $1M per staffer each month. Low morale can end your post.</p>`;
 O.st.forEach((x,i)=>{h+=`<div class="ib"><b>${x.n}</b><span class="mut">skill ${x.k} · morale ${x.l}</span><button onclick="coach(${i})">COACH $5M</button><button onclick="fire(${i})">FIRE</button></div>`});
 if((C.theaterLog||[]).length){h+=`<p class="mut" style="margin:8px 12px 4px"><b>SUBORDINATE DISPATCHES // RECENT THEATER ACTIONS</b></p>`;C.theaterLog.forEach(tl=>{h+=`<div class="ib"><span class="kd">THEATER</span><span class="mut">${tl}</span></div>`})}
 if(O.st.length<6)h+=`<div class="ib"><b>Hire a staffer</b><span class="mut">$20M</span><button onclick="hire()">HIRE</button></div>`;if(C.rank>=8)h+=`<div class="ib"><b>Replace the President</b><span class="mut">$50M · severe legal exposure</span><button onclick="replacePres()">DO IT</button></div>`;
 if(C.nepo&&C.rank<9){h+=`<div class="ib"><b>★ Nepotism Reinstatement</b><span class="mut">$25M · regain Supreme Security Director with SEVERE scandal</span><button onclick="nepoRegainPost()">REINSTATE VIA FAMILY PULL</button></div>`}
 if(C.rank>=9){h+=`<div class="ib"><b>Order Border Offensive (Start War)</b><span class="mut">$60M · massive war risk spike</span><button onclick="startWar()">EXECUTE</button></div>`;h+=`<div class="ib"><b>CIA Covert Removal of Rival</b><span class="mut">$30M · removes internal plot & adds heat</span><button onclick="ciaRemove()">AUTHORIZE</button></div>`;h+=`<div class="ib"><b>Bury All Active Scandals</b><span class="mut">$40M · clears legal exposure</span><button onclick="buryScandals()">EXECUTE</button></div>`}return h}
const propEv=s=>{const i=Math.floor(R()*PROPOSALS.length),t=PROPOSALS[i],q=Math.min(.9,Math.max(.1,t.o+(s.k-50)/250)),minBud=t.c,minSk=45+t.c,okReq=(C.bud>=minBud&&s.k>=minSk&&L[t.a]>=35);return ev('prop','PROPOSAL: '+t.n,`${s.n} (skill ${s.k}) submits a proposal. ${t.d} Cost: $${t.c}M. REQUIREMENTS: Budget ≥ $${minBud}M, Staff Skill ≥ ${minSk}, ${AG[t.a]} standing ≥ 35 (${tier(L[t.a])}). Status: ${okReq?'MEETS REQUIREMENTS':'DOES NOT MEET REQUIREMENTS'}.`,'Check the requirements before signing off. Rubber-stamping flawed proposals invites trouble; blocking solid ones angers your team.',[['APPROVE AND FUND','Fund it and credit the author.',0,0,0,0],['REJECT','Decline the proposal.',0,0,0,0],['APPROVE AND TAKE THE CREDIT','Fund it and present it as your own initiative.',0,0,0,0]],[0,0,0],'prop',[0,0,0],{t:i,s:s.n,q,okReq})};
function propAct(e,i){const x=e[12],t=PROPOSALS[x.t],s=C.of.st.find(z=>z.n===x.s),met=x.okReq??true;
 if(i===1){
  if(met){C.rep=clampRep(C.rep-6);L[WH]=clamp(L[WH]-4);if(s)s.l=clamp(s.l-18);C.of.st.forEach(z=>z.l=clamp(z.l-5));log('REPRIMAND: You rejected a fully qualified proposal ("'+t.n+'"). Your staff is furious and may move to oust you.','bad');if(C.of.st.length>=3&&R()<.35&&!pend.some(z=>z[11]==='cp'))pend.push(cpEv('you'))}
  else{C.rep=clampRep(C.rep+3);if(s)s.l=clamp(s.l-4);log('Good judgment: you rejected "'+t.n+'" because it did not meet requirements.','ok')}
  return}
 if(C.bud<t.c){log('Not enough budget. The proposal is shelved.','bad');if(s)s.l=clamp(s.l-4);return}
 C.bud-=t.c;
 if(!met){C.rep=clampRep(C.rep-8);C.sc.heat=clamp(C.sc.heat+14);C.sc.cause='approving an unqualified proposal ('+t.n.toLowerCase()+')';if(s)s.l=clamp(s.l+4);log('TROUBLE: You approved "'+t.n+'" despite missing requirements. Oversight opens an inquiry.','bad');return}
 const ok=R()<x.q;if(ok){applyFx(t.f);C.of.pr+=t.pr;if(t.sci)C.sci++}C.rep=clampRep(C.rep+(i===2?2:1)+(ok?2:0));
 if(s){s.l=clamp(s.l+(i===2?-12:12));if(i===2&&s.l<20){C.sc.heat=clamp(C.sc.heat+8);C.sc.cause='taking credit for staff work';log(s.n+' is bitter about the stolen credit and talks to colleagues.','bad')}}
 log(ok?'"'+t.n+'" succeeds. '+t.x+'.':'"'+t.n+'" falls short of its goals.',ok?'ok':'bad')}
const scanEv=()=>ev('pers','SCANDAL: '+(C.sc.cause||'improper conduct').toUpperCase(),`A newspaper alleges that ${me()} was involved in ${C.sc.cause||'improper conduct'}. A congressional committee requests testimony. Legal exposure: ${expBand(C.sc.heat)}.`,'Scandals often end because of how the response unfolds, not only because of the act itself.',[['COOPERATE FULLY','Testify and hand over the files.',0,0,0,0],['DENY AND FIGHT','Stand by your account.',0,0,0,0],['RESIGN THE POST QUIETLY','Step down a grade and limit the damage.',0,0,0,0]],[0,0,0],'scan');
const relEv=x=>ev('life',x[1],x[2],x[3],x[4].map(a=>a.slice(0,6)),x[4].map(a=>a[6]),'rl',x[4].map(a=>a[7]),{b:x[4].map(a=>a[8]||0),a:x[4].map(a=>a[9]||0),h:x[4].map(a=>a[10]||0)});
const tmpEv=x=>ev('life',x[0],x[1],x[2],x[3].map(a=>a.slice(0,6)),x[3].map(a=>a[6]),'tmp',x[3].map(a=>a[7]),{h:x[3].map(a=>a[8]),b:x[3].map(a=>a[9]),g:x[3].map(a=>a[10]),c:x[4]});
function extraAct(e,i,c){const P=C.pl,x=e[12];
 if(c==='cp'){const k=x;
  if(k==='against'){if(i===0){if(R()<.45+L[PEN]/200){L[PEN]=clamp(L[PEN]+15);L[WH]=clamp(L[WH]-30);S.p=clamp(S.p-8);C.sc.heat=clamp(C.sc.heat+15);C.sc.cause='taking part in a coup';C.rep=clampRep(C.rep+3);log('The coup succeeds. The new government rewards your support.','ok')}else oust(2,'failed coup')}else if(i===1){L[WH]=clamp(L[WH]+25);L[PEN]=clamp(L[PEN]-20);C.rep=clampRep(C.rep+3);log('The plot is crushed. The President is grateful.','ok')}else{if(R()<.5){S.p=clamp(S.p-6);L[WH]=clamp(L[WH]-15);log('The plot succeeds without you. You keep your post, barely.','bad')}else{L[PEN]=clamp(L[PEN]-8);log('The plot collapses without you. Nobody forgets who stayed silent.','bad')}}}
  if(k==='own'){if(i===0){if(R()<.25+L[PEN]/300+S.m/400){C.rank=Math.max(C.rank,9);L[WH]=60;S.p=clamp(S.p-12);C.sc.heat=clamp(C.sc.heat+20);C.sc.cause='seizing power';C.hist.push([MON[C.m-1].slice(0,3),'Seized control of the executive']);log('YOU SEIZE CONTROL. You are now '+RANKS[9].t+'. The President serves at your pleasure.','ok')}else oust(3,'failed coup')}else{C.rep=clampRep(C.rep+2);L[WH]=clamp(L[WH]+15);log('You decline. Civilian rule survives another day.','ok')}}
  if(k==='you'){if(i===0){if(R()<.45+C.rep/1000+L[WH]/250){L[WH]=clamp(L[WH]-10);C.sc.heat=clamp(C.sc.heat+12);C.sc.cause='purging critics inside the agency';log('You outmaneuver the plotters and purge their ringleaders, though your reputation remains bruised.','ok')}else oust(2,'ousted by subordinates over poor performance')}else if(i===1){C.rep=clampRep(C.rep-5);C.of.st.forEach(z=>z.l=clamp(z.l+10));log('You admit your missteps and promise reforms to appease the plotters.','bad')}else oust(3,'stepped down amid internal revolt')}return}
 if(c==='tvote'){if(i===0){C.rep=clampRep(C.rep+2);log('You recorded your vote to stand by division leadership.','ok')}else{S.p=clamp(S.p-3);log('You voted to eject leadership. Corridors buzz with talk of a shakeup.','bad')}return}
 if(c==='supvote_nepo'){if(i===0){C.rep=clampRep(C.rep+6);L[WH]=clamp(L[WH]+12);log('RETENTION VOTE: The tally comes back decisively in your favor. You remain Supreme Security Director.','ok')}else{C.rank=Math.max(0,C.rank-2);C.rep=40;log('You tell your father you are done. You step down cleanly from Supreme Security Director.','bad')}return}
 if(c==='supvote'){if(i===0){if(R()<0.45+C.rep/900){C.rep=clampRep(C.rep+5);log('RETENTION VOTE SURVIVED: You keep the seat of Supreme Security Director.','ok')}else{C.rank=Math.max(0,C.rank-2);C.rep=35;log('EJECTED: The division votes you out as Supreme Security Director.','bad')}}else{C.rank=Math.max(0,C.rank-2);C.rep=35;log('You step down ahead of the retention vote.','bad')}return}
 if(c==='bm'){if(i===0){if(C.bud>=15)C.bud-=15;C.sc.heat=clamp(C.sc.heat+8);C.sc.cause='paying off a summit blackmailer';log('You wire $15M to buy silence and burn the negatives. The story stops—for now.','bad')}else if(i===1){S.p=clamp(S.p-6);C.rep=clampRep(C.rep-6);log('You refuse to pay. The photo runs in a minor column and fades after a rough week.','bad')}else{C.sc.heat=clamp(C.sc.heat+14);C.sc.cause='using office power to suppress summit photos';log('You lean on editors through back channels to bury the photo. Scandal heat +14.','bad')}C.summitBlackmail=null;return}
 if(c==='fit'){if(i===0){P.fit=clamp((P.fit??65)+12);log('You own the evaluation and commit to a training plan. Fitness rises to '+P.fit+'%.','ok')}else if(i===1){P.fitHide=3;L[WH]=clamp(L[WH]-2);log('Personnel grants a temporary 3-month medical waiver so you can recover.','ok')}else{P.fitHide=6;C.sc.heat=clamp(C.sc.heat+12);C.sc.cause='falsifying a medical fitness evaluation';log('You quietly bury your fitness evaluation. Nobody notices—for now.','bad')}return}
 if(c==='rl'){P.pb=clamp(P.pb+x.b[i]);if(x.a[i])L[P.pa]=clamp(L[P.pa]+x.a[i]);if(x.h[i]){C.sc.heat=clamp(C.sc.heat+x.h[i]);C.sc.cause='sharing sensitive information with a partner\'s agency'}}
 if(c==='tmp'){if(x.h[i]){C.sc.heat=clamp(C.sc.heat+x.h[i]);C.sc.cause=x.c}C.bud+=x.b[i];if(x.g[i])L[x.g[i][0]]=clamp(L[x.g[i][0]]+x.g[i][1])}
 if(c==='pet'){if(i===0){C.of.st.forEach(z=>z.l=clamp(z.l+12));C.rep=clampRep(C.rep-2)}else oust(1,'staff no-confidence vote')}
 if(c==='scan'){const h=C.sc.heat,nk=C.sc.cause.includes('nuclear'),np=C.nepo?0.25:0;
  if(i===0){C.rep=clampRep(C.rep-(C.nepo?3:8));S.p=clamp(S.p-(C.nepo?2:5));if(R()<Math.max(0,(h-40)/100)+(nk?.3:0)-np)oust(2,'scandal');else{C.sc.heat=C.nepo?10:20;log(C.nepo?'You pull a few family strings. The committee softens the inquiry to a quiet note.':'Your cooperation spares you. The committee closes the inquiry with a reprimand.','ok')}}
  else if(i===1){if(R()<L[WH]/150+(100-h)/300-(nk?.25:0)+np){C.sc.heat=C.nepo?20:35;C.rep=clampRep(C.rep-(C.nepo?1:3));log(C.nepo?'Old friends make a few phone calls. The story cools off fast.':'You weather the storm. The story fades, but your name stays in the files.','ok')}else oust(2,'scandal')}
  else{if(C.nepo){C.rep=clampRep(C.rep-2);C.sc.heat=5;log('You pull strings for a quiet lateral reassignment. Your rank stays intact.','ok')}else{C.rank=Math.max(0,C.rank-1);C.rep=35;C.sc.heat=10;C.hist.push([MON[C.m-1].slice(0,3),'Resigned post after scandal']);log('You resign your post quietly. The story dies within a week.','bad')}}}}
function officeMonth(){const O=C.of,P=C.pl;
 O.sub=O.sub.filter(x=>{if(--x.m>0)return true;const t=PROPOSALS[x.t],q=Math.min(.9,Math.max(.1,t.o+(C.rep-150)/800+(L[t.a]-50)/300));
  if(R()<q){applyFx(t.f);C.rep=clampRep(C.rep+3);O.pr+=t.pr;if(t.sci)C.sci++;log('PROPOSAL APPROVED: "'+t.n+'". Your superior credits your initiative. Prestige +'+t.pr+'.','ok')}else{C.rep=clampRep(C.rep-1);log('PROPOSAL REJECTED: "'+t.n+'". Feedback: not the right moment.','bad')}return false});
 if(C.rank<3&&O.st.length){O.st=[];O.init=0;log('Your staff is reassigned.')}
 if(C.rank>=3&&!O.init){O.init=1;O.st=[mkStaff(),mkStaff(),mkStaff()];log('You are given a team of three staff.','ok')}
 if(C.rank>=3){C.bud=Math.max(0,C.bud-O.st.length);O.st.forEach(x=>{x.l=clamp(x.l+(C.rep>=200&&R()<.3?1:C.rep<40&&C.dec>5&&R()<.4?-2:0)+(R()<.1?-1:0));if(x.k>=65&&R()<.06){C.rep=clampRep(C.rep+1);log(x.n+'\'s work earns praise for your office.','ok')}if(R()<.05&&pend.filter(e=>e[9]==='prop').length<4)pend.push(propEv(x))});
  const av=O.st.length?O.st.reduce((a,x)=>a+x.l,0)/O.st.length:100;
  if(O.st.length>=3&&av<28&&R()<.25&&!pend.some(e=>e[11]==='pet'))pend.push(ev('pers','STAFF NO-CONFIDENCE PETITION',`Your staff has filed a petition with Personnel questioning your leadership, ${me()}. Morale in the office is at its lowest in years.`,'Managers who ignore their teams often lose them, and sometimes their posts.',[['MEET WITH YOUR STAFF','Listen and make changes.',0,0,0,0],['IGNORE THE PETITION','It will pass.',0,0,0,0]],[-2,0],'pet'))}
 const sc=C.sc;if(sc.heat>0&&R()<.5)sc.heat--;if(sc.heat>10&&R()<sc.heat/600&&!pend.some(e=>e[11]==='scan'))pend.push(scanEv());
 if(R()<.04&&!pend.some(e=>e[11]==='tmp'))pend.push(tmpEv(pick(TEMPT)));
 ensureFitCustom();
 if(P.fitCoach){P.fitCoach.months++;P.fit=clamp((P.fit??65)+2);}else{P.fit=clamp((P.fit??65)-(P.fitArrogance?2:1));}
 if(P.fitHide>0)P.fitHide--;
 if(P.formerCoach&&(C.y*12+C.m-P.formerCoach.leftAt)>=3&&(P.fit??65)<50&&!C.juggle&&R()<0.18){triggerCoachReturn();}
 if(P.fit<30&&!P.fitHide&&R()<.22&&!pend.some(e=>e[11]==='fit')){P.fitFailed=true;pend.push(ev('pers','FITNESS & READINESS EVALUATION',`Medical and Personnel flag that ${me()}'s physical fitness (${P.fit}%) has fallen below agency standards. How do you want to handle this?`,'Physical readiness is monitored alongside clearance reviews. You decide whether to face it, request an extension, or take the risk of hiding it.',[['OWN IT & TRAIN HARD','Accept a minor note, gain +12 fitness from an intensive plan, no scandal risk.',0,0,0,0],['REQUEST A 30-DAY WAIVER','Use your standing to pause checks for 3 months.',0,0,0,0],['HIDE THE RESULTS','Bury the medical report (adds scandal risk).',0,0,0,0]],[-2,0,0],'fit',[2,0,0]))}
 const avStaff=O.st.length?O.st.reduce((a,x)=>a+x.l,0)/O.st.length:100;if(C.rank>=3&&!pend.some(e=>e[11]==='cp')){const poorJob=((C.rep<30&&C.dec>8)||S.r>68||L[WH]<38||(O.st.length>=3&&avStaff<38));if(poorJob&&R()<.05)pend.push(cpEv('you'));else if(L[PEN]<45&&S.m>55&&L[WH]>=40&&R()<.012)pend.push(cpEv('against'));else if(C.rank>=6&&L[PEN]>=70&&L[WH]<40&&R()<.03)pend.push(cpEv('own'))}
 if(P.pn&&R()<.12&&!pend.some(e=>e[11]==='rl')){const ok=RELEV.filter(x=>x[0]<=stage()&&(!x[5]||P.kids>0));pend.push(relEv(pick(ok)))}}
function plAct(k,i){const P=C.pl,cost={leave:2,propose:2,wedding:2,trip:2,family:2}[k]||1;if(P.ft<cost){log('You have no free time this month.');return}
 const bump=(b,w,m)=>{P.pb=Math.min(100,P.pb+b);P.wb=clamp(P.wb+w);log(m,'ok')};
 if(k==='coffee'){const c=P.col[i];c.b=Math.min(100,c.b+10);P.wb=clamp(P.wb+3);if(P.pn===c.n)P.pb=Math.min(100,P.pb+5);L[c.a]=clamp(L[c.a]+1);log('Coffee with '+c.n+' of '+AG[c.a]+'. They are warmer toward you.','ok')}
 else if(k==='favor'){const c=P.col[i];c.b-=15;S.r=clamp(S.r-2);L[c.a]=clamp(L[c.a]+3);log(c.n+' puts in a word for you at '+AG[c.a]+'. You owe them one.','ok')}
 else if(k==='dinner'){const c=P.col[i];pend.push(ev('life','WORKPLACE RELATIONSHIP: '+c.n,`You and ${c.n} of ${AG[c.a]} have grown close. Cleared personnel must report close relationships to Security.`,'Disclosure rules exist because relationships can be pressure points. Honesty protects both of you.',[['DISCLOSE TO SECURITY','File the report. A little awkward, a clean record.',0,0,0,0],['KEEP IT PRIVATE','Say nothing. A later review could expose it.',0,0,0,0],['REMAIN COLLEAGUES','Not worth the complications.',0,0,0,0]],[2,0,-1],'rel',[6,8,-2],i))}
 else if(k==='date')bump(8,5,'An evening out with '+P.pn+'.');
 else if(k==='trip')bump(18,10,'A weekend away with '+P.pn+'. You return rested.');
 else if(k==='talk')bump(5,2,'You and '+P.pn+' have an honest talk about the job and the future.');
 else if(k==='meetfam')bump(10,4,'You spend the weekend with '+P.pn+'\'s family.');
 else if(k==='propose'){P.eng=true;bump(12,8,'You propose. '+P.pn+' says yes.')}
 else if(k==='wedding'){P.mar=true;P.pb=100;P.wb=clamp(P.wb+12);L[P.pa]=clamp(L[P.pa]+(P.hid?0:5));log('You and '+P.pn+' are married. Security opens a spouse clearance file. The rings are gold, and the night crew swears gold is made when dead suns collide.','ok')}
 else if(k==='family'){P.kids++;P.wb=clamp(P.wb+8);P.pb=Math.min(100,P.pb+6);log('Your family grows. Evenings will never be the same.','ok')}
 else if(k==='end'){log('You end the relationship with '+P.pn+' kindly.','bad');P.wb=clamp(P.wb-8);P.pn=null;P.eng=false;P.pm=0}
 else if(k==='workout'){P.fit=clamp((P.fit??65)+20);P.wb=clamp(P.wb+4);log('You hit the gym and run drills. Fitness improves to '+P.fit+'%.','ok')}
 else if(k==='flirtlounge'){P.fit=clamp((P.fit??65)-6);P.wb=clamp(P.wb+12);C.rep=clampRep(C.rep+2);log('You skip the treadmill for a cheeky, candlelit evening at the diplomatic lounge—flirty banter, fancy appetizers, and zero regrets. (Wellbeing +12, Fitness -6)','ok')}
 else if(k==='meet'){const c=P.col[i],ca=(c.awards||['Service Star']).join(', '),ma=(C.awards||[]).length?C.awards.join(', '):'Junior Service Pin';c.b=Math.min(100,c.b+12);L[c.a]=clamp(L[c.a]+4);C.rep=clampRep(C.rep+4);log(`MEETING WITH ${c.n} (${AG[c.a]}): You compare notes on strategy and trade stories over your decorations. Your awards: ${ma}. Their awards: ${ca}.`,'ok')}
 else if(k==='bribe'){const c=P.col[i];if(C.bud<15){log('Insufficient budget to bribe '+c.n+'.');return}C.bud-=15;c.b=Math.min(100,c.b+18);L[c.a]=clamp(L[c.a]+12);L[WH]=clamp(L[WH]+6);C.sc.heat=clamp(C.sc.heat+14);C.sc.cause='bribing '+c.n+' to protect your position';log(`BACKROOM DEAL: You slip $15M in discretionary funds to ${c.n} (${AG[c.a]}). They agree to shield your position. (Standing +12, Scandal Heat +14)`,'bad')}
 else if(k==='endorse'){const c=P.col[i];if(c.b<40){log(c.n+' does not trust you enough yet to endorse you.');return}c.b-=10;C.rep=clampRep(C.rep+12);L[WH]=clamp(L[WH]+5);log(`ENDORSEMENT: ${c.n} (${AG[c.a]}) circulates a glowing memo praising your leadership. (Reputation +12)`,'ok')}
 else if(k==='hidefit'){if(P.fit>=35){log('Your fitness is not low enough to need hiding.');return}P.fitHide=4;C.sc.heat=clamp(C.sc.heat+6);C.sc.cause='falsifying fitness records';log('You pad your physical evaluation numbers to hide your low fitness.','bad')}
 else if(k==='leave'){P.wb=clamp(P.wb+20);C.rep=clampRep(C.rep-1);log('You take a week of leave.','ok')}
 P.ft-=cost;desk.k=null;desk();save()}
function plHtml(){const P=C.pl,fit=P.fit??65,st=stage(),SN=['Dating','Serious','Engaged','Married'],B=(l,k,i)=>`<button onclick="plAct('${k}',${i||0})">${l}</button>`;
 ensureExpression();const attr=getAttractiveness(),g=C.gender||'male',tiers=LUXURY_TIERS[g]||LUXURY_TIERS.nonbinary,curPol=tiers.find(t=>t.id===P.polishTier)||tiers[0],needComp=(fit<45&&curPol.cost===0);
 let h=`<div class="bar"><span>WELLBEING<b>${P.wb}%</b></span><i><b style="width:${P.wb}%;background:${P.wb<30?'var(--r)':'var(--g)'}"></b></i></div><div class="bar"><span>FITNESS<b>${fit}%</b></span><i><b style="width:${fit}%;background:${fit<30?'var(--r)':fit<55?'var(--a)':'var(--g)'}"></b></i></div><div class="bar"><span>ATTRACTIVENESS<b>${attr}%</b></span><i><b style="width:${attr}%;background:${attr<35?'var(--r)':attr<60?'var(--a)':'var(--g)'}"></b></i></div><p class="mut" style="margin:6px 12px">Free time: ${P.ft}/${C.rank>=8?5:C.rank>=5?4:3} this month. ${P.pn?`Partner: ${P.pn} (${AG[P.pa]}), ${SN[st].toLowerCase()}${P.kids?`, ${P.kids} child${P.kids>1?'ren':''}`:''}.`:'No partner.'}</p>`;
 ensureDatingV39();P.col.forEach((c,i)=>{const canCheat=(P.pn&&P.pn!==c.n&&c.b>=25);h+=`<div class="ib"><b>${c.n}</b><span class="mut">${AG[c.a]} · bond ${c.b}${P.flings.includes(c.n)?' · secret fling':''}</span>${B('COFFEE','coffee',i)}${c.b>=60?B('ASK A FAVOR','favor',i):''}${!P.pn&&c.b>=45?B('DINNER','dinner',i):''}${canCheat?`<button onclick="cheatWithContact(${i})">CHEAT / RENDEZVOUS</button>`:''}</div>`});
 if(P.pn)h+=`<div class="ib"><b>${P.pn}</b><span class="mut">${SN[st]} · bond ${P.pb}</span>${B('EVENING OUT','date')}${B('WEEKEND TRIP (2)','trip')}${B('HONEST TALK','talk')}${st>=1&&st<3?B('MEET FAMILY','meetfam'):''}${st===1&&P.pm>=12&&P.pb>=60?B('PROPOSE (2)','propose'):''}${st===2&&P.pm>=15?B('WEDDING (2)','wedding'):''}${st===3&&P.pm>=24&&P.kids<2&&P.pb>=60?B('START A FAMILY (2)','family'):''}${st<3?B('END IT','end'):''}</div>`;
 const myAw=(C.awards||[]).length?C.awards.join(' · '):'None yet';
 P.col.forEach((c,i)=>{if(C.rank>=5){h+=`<div class="ib"><b>Summit w/ ${c.n}</b><span class="mut">Awards: ${(c.awards||[]).join(', ')}</span>${B('MEET','meet',i)}${B('BRIBE $15M','bribe',i)}${B('ENDORSEMENT','endorse',i)}</div>`}});
 return h+`<div class="ib"><b>Your Awards & Medals</b><span class="mut">${myAw}</span></div><div class="ib"><b>Exercise & Lifestyle</b><span class="mut">Optional conditioning & coach retainer</span>${B('WORK OUT','workout')}${B('LOUNGE NIGHT','flirtlounge')}${fit<35?B('HIDE LOW FITNESS','hidefit'):''}${P.fitCoach?`<button onclick="fireFitCoach()">FIRE ${P.fitCoach.name.toUpperCase()}</button>`:`<button onclick="hireFitCoach()">HIRE COACH $12M</button>`}<button onclick="toggleFitArrogance()">${P.fitArrogance?'ATTITUDE: ARROGANT':'ATTITUDE: PRAGMATIC'}</button>${P.formerCoach?`<button onclick="triggerCoachReturn()">MEET FORMER COACH</button>`:''}</div><div class="ib"><b>Appearance &amp; Polish</b><span class="mut">Eyes: <b>${P.eyeColor}</b> · Hair: <b>${P.hairColor}</b> · ${curPol.lbl}${needComp?' (Low fitness — invest in polish/makeup to lift attractiveness!)':''}</span><button onclick="cycleEyeColor()">EYE COLOR</button><button onclick="cycleHairColor()">HAIR COLOR</button>${tiers.map(t=>`<button onclick="setPolishTier('${t.id}')">${t.lbl.toUpperCase()}${t.cost>0?' $'+t.cost+'M':' FREE'}</button>`).join('')}</div><div class="ib"><b>Rest</b><span class="mut">Recover your wellbeing</span>${B('TAKE LEAVE (2)','leave')}</div>`}

const cpEv=k=>{const T={against:['A PLOT AGAINST THE PRESIDENT','Senior officers are planning to remove the President. They ask where you stand.',[['SUPPORT THE PLOTTERS','Back the takeover.',0,-2,3,-6],['WARN THE PRESIDENT','Expose the plot.',-2,0,-2,3],['STAY NEUTRAL','Say nothing and wait.',2,0,0,0]],[PEN,'Join us or stand aside.',0],'The generals are moving tonight.'],own:['THE OPPORTUNITY','The generals will follow you. The White House has lost the room. You could take control of the executive.',[['SEIZE CONTROL','Take command of the state.',0,-3,5,-10],['STAND DOWN','Remain loyal to civilian rule.',-2,2,0,3]],[PEN,'The army is ready. Give the word.',0],'Troops are at the doors, waiting for your word.'],you:['INTERNAL PLOT TO OUST YOU',(()=>{const fl=[];if(C.pl.fitFailed||(C.pl.fit??65)<35)fl.push('failing physical fitness standards');if(C.sc.heat>=25&&C.sc.cause)fl.push('scandal over '+C.sc.cause);if(S.r>=65)fl.push('escalating war risk ('+S.r+'%)');if(L[WH]<38)fl.push('broken White House confidence');if((C.of.st||[]).some(s=>s.l<35))fl.push('low staff morale and resentment');const reason=fl.length?fl.join(', '):'disagreements over your recent decisions';return 'Senior deputies and department heads are circulating a vote to remove you, citing '+reason+'.'})(),[['PURGE THE RINGLEADERS','Use your authority to remove the plotters before they vote.',2,-2,-3,-4],['PROMISE REFORMS','Concede mistakes and offer concessions to keep your seat.',0,0,2,0],['STEP DOWN','Resign before they force you out.',0,0,-2,-4]],[WH,'Hold your post and shut down the revolt.',0],'Closed-door meetings are underway down the hall. Your keycard access is already under review.']}[k];const e=ev('sf',T[0],T[1],'STATECRAFT: Coups succeed when the people who guard the guards stop obeying.',T[2],null,'cp',null,k);e[4]=T[3];e[6]=[T[4],0,0];return e};
function replacePres(){if(C.bud<50){log('Insufficient budget.');return}C.bud-=50;C.sc.heat=clamp(C.sc.heat+35);C.sc.cause='removing the president from office';C.pres='President '+pick(_UN);L[WH]=80;S.p=clamp(S.p-6);log('The President is removed. '+C.pres+' is sworn in. Everyone understands who made the decision.','bad');desk.k=null;desk();save()}

function startWar(){if(C.bud<60){log('Insufficient budget.');return}C.bud-=60;S.r=clamp(S.r+35);S.t=clamp(S.t-30);S.m=clamp(S.m+20);S.p=clamp(S.p-10);C.sc.heat=clamp(C.sc.heat+25);C.sc.cause='initiating an unauthorized military offensive';C.rep=clampRep(C.rep+10);log('SUPREME DIRECTIVE: You order a full border offensive against Soviet positions. War risk surges and global capitals go to high alert.','bad');startBattle('CENTRAL EUROPEAN FRONT');desk.k=null;desk();save()}
function ciaRemove(){if(C.bud<30){log('Insufficient budget.');return}C.bud-=30;pend=pend.filter(e=>e[11]!=='cp'&&e[11]!=='pet');L[PEN]=clamp(L[PEN]+8);L[CIA]=clamp(L[CIA]+10);C.sc.heat=clamp(C.sc.heat+28);C.sc.cause='authorizing covert removal of domestic rivals';log('CIA COVERT ACTION: The Agency quietly removes key plotters from your path. Internal plots are cleared, though scandal risk spikes.','bad');desk.k=null;desk();save()}
function buryScandals(){if(C.bud<40){log('Insufficient budget.');return}C.bud-=40;C.sc.heat=0;C.sc.cause='';pend=pend.filter(e=>e[11]!=='scan');C.rep=clampRep(C.rep+5);log('EXECUTIVE COVER-UP: All active inquiries and scandal files are sealed under national security classification.','ok');desk.k=null;desk();save()}

const newFronts=()=>[
 {id:'NORTHERN_SEA',name:'NORTHERN SEA & ARCTIC',heat:35,grip:55,note:'Submarine patrols & radar picket line.'},
 {id:'CENTRAL_FRONT',name:'CENTRAL EUROPEAN FRONT',heat:45,grip:50,note:'Armor formations & forward airbases.'},
 {id:'PACIFIC_RIM',name:'PACIFIC & MARITIME RIM',heat:30,grip:60,note:'Carrier groups, straits & island bases.'},
 {id:'ORBITAL_DEEP',name:'DEEP SPACE & ORBITAL NET',heat:25,grip:65,note:'Telemetry relays, early warning & STARFALL.'}
];
const newOfficials=()=>[
 {id:'secdef',title:'Secretary of Defense',name:'Gen. R. Halstead',dept:'Pentagon',loyalty:52,plotting:false},
 {id:'dcia',title:'Director of Central Intelligence',name:'M. Vance',dept:'CIA',loyalty:50,plotting:false},
 {id:'secstate',title:'Secretary of State',name:'Amb. C. Sterling',dept:'State Dept',loyalty:58,plotting:false},
 {id:'cos',title:'White House Chief of Staff',name:'A. Mercer',dept:'White House',loyalty:55,plotting:false},
 {id:'norad_cmd',title:'Warning Net Chief',name:'Gen. T. Kael',dept:'NORAD',loyalty:54,plotting:false}
];

function syncAscension(){
 if(!C)return;
 C.fronts=C.fronts||newFronts();
 C.officials=C.officials||newOfficials();
 const staffPlotters=(C.of&&C.of.st||[]).filter(s=>s.l<32);
 const shouldPlot=(C.rep<120&&C.dec>6)||S.r>68||L[WH]<35||staffPlotters.length>0;
 C.officials.forEach((o,idx)=>{
  if(shouldPlot&&!o.plotting&&R()<.18){o.plotting=true;log('INTEL ALERT: '+o.title+' ('+o.name+') is quietly organizing an ouster move against you.','bad')}
  if(!shouldPlot&&o.plotting&&R()<.25){o.plotting=false}
 });
}

function frontAct(idx,act){
 if(!C||C.rank<7){log('Requires Deputy Director General (Rank 7) or higher for direct theater actions.');return}
 C.fronts=C.fronts||newFronts();
 const f=C.fronts[idx];if(!f)return;
 if(act==='reinforce'){if(C.bud<15){log('Insufficient budget ($15M needed).');return}C.bud-=15;f.grip=clamp(f.grip+14);f.heat=clamp(f.heat+4);S.m=clamp(S.m+4);C.rep=clampRep(C.rep+3);log('THEATER ACTION ['+f.name+']: Reinforced forward posture. Grip '+f.grip+'%, Readiness +4.','ok')}
 else if(act==='deescalate'){if(C.bud<10){log('Insufficient budget ($10M needed).');return}C.bud-=10;f.heat=clamp(f.heat-16);S.r=clamp(S.r-5);S.t=clamp(S.t+4);log('THEATER ACTION ['+f.name+']: Pulled back tripwires and opened a calm channel. Front heat '+f.heat+'%, War Risk -5.','ok')}
 else if(act==='strike'){if(C.rank<9){log('Requires Supreme Security Director (Rank 9) for unrestricted theater strikes.');return}if(C.bud<25){log('Insufficient budget ($25M needed).');return}C.bud-=25;f.heat=clamp(f.heat+24);f.grip=clamp(f.grip+10);S.r=clamp(S.r+14);S.t=clamp(S.t-10);C.sc.heat=clamp(C.sc.heat+14);C.sc.cause='launching an unapproved theater strike in '+f.name;C.theaterLog=C.theaterLog||[];C.theaterLog.unshift('OFFENSIVE ORDERED: Strike launched in '+f.name+' by '+(C.customDept||'Command')+'.');C.theaterLog=C.theaterLog.slice(0,5);log('SUPREME STRIKE ['+f.name+']: Command offensive initiated. Front heat '+f.heat+'%, War Risk +14.','bad');startBattle(f.name);if(false){C.wargame={round:1,maxRounds:4,playerScore:0,oppScore:0,playerMorale:80,oppMorale:80,log:['THEATER ENGAGEMENT OPENED in '+f.name+'. Opposing forces are responding.']}}}
 else if(act==='covert'){if(C.rank<8){log('Requires Director General (Rank 8) or higher for theater covert ops.');return}if(C.bud<15){log('Insufficient budget ($15M needed).');return}C.bud-=15;f.heat=clamp(f.heat-8);f.grip=clamp(f.grip+9);C.sc.heat=clamp(C.sc.heat+6);C.sc.cause='covert intervention in '+f.name;log('COVERT OP ['+f.name+']: Shadow operatives reshaped the local balance in '+f.name+'.','ok')}
 desk.k=null;desk();save();
}

function offControl(idx,act){
 if(!C||C.rank<4){log('Requires National Security Coordinator (Rank 4+) to direct senior officials.');return}
 C.officials=C.officials||newOfficials();
 const o=C.officials[idx];if(!o)return;
 if(act==='fire_off'){
  if(C.rank<7){log('Requires Deputy Director General (Rank 7+) to dismiss senior officials.');return}
  const wasPlot=o.plotting;
  const repNames=['K. Thorne','V. Lind','R. Hollis','M. Darzi','S. Vance'];
  o.name='Acting '+repNames[idx%repNames.length];
  o.loyalty=68;o.plotting=false;
  C.rep=clampRep(C.rep+(wasPlot?6:-3));
  if(!wasPlot){C.sc.heat=clamp(C.sc.heat+8);C.sc.cause='dismissing loyal official '+o.title}
  log(wasPlot?'OUSTER THWARTED: Fired plotting official '+o.title+' and installed an acting replacement.':'DISMISSED: Replaced '+o.title+' with '+o.name+'.',wasPlot?'ok':'bad');
 }else if(act==='summon'){
  if(C.bud<10){log('Insufficient budget ($10M needed).');return}
  C.bud-=10;o.loyalty=clamp(o.loyalty+14);if(o.loyalty>=65)o.plotting=false;
  log('SUMMONED '+o.title+' ('+o.name+'): Laid down the law. Loyalty now '+o.loyalty+'%.','ok');
 }else if(act==='reassign'){
  if(C.rank<8){log('Requires Director General (Rank 8+) to reshuffle government officials.');return}
  o.loyalty=clamp(o.loyalty+8);o.plotting=false;C.rep=clampRep(C.rep+4);
  log('RESHUFFLED '+o.title+': Reassigned their deputies and neutralized any plot against you.','ok');
 }
 desk.k=null;desk();save();
}

function firePlotterStaff(sIdx){
 if(!C||C.rank<5){log('Requires Director of Crisis Operations (Rank 5+) to purge plotting staff.');return}
 const s=C.of.st[sIdx];if(!s)return;
 C.of.st.splice(sIdx,1);
 C.rep=clampRep(C.rep+4);
 log('PURGED PLOTTER: Fired '+s.n+' before their dissent could snowball.','ok');
 desk.k=null;desk();save();
}

function tmapHtml(){
 if(!C)return'';
 ensureCampus();
 let cHtml=campusHtml();
 syncAscension();
 if(C.rank<2){
  return cHtml+'<p class="mut" style="margin:6px 12px"><b>Rank Ascension Unlocks:</b> Rank 2+ Protégé Mentoring · Rank 3+ Med Log Cover · Rank 4+ Officials & Confrontations · Rank 5+ Country Club, Summits & Plotter Purge · Rank 6+ Press Conferences · Rank 7+ Theater Map, Hearings & Building Upgrades · Rank 8+ Petty Decrees & President Replacement · Rank 9 Supreme Powers.</p>';
 }
 let h='';
 if(C.rank>=2&&C.rank<7){
  h+=`<p class="mut" style="margin:6px 12px">Ascension Tier (Rank ${C.rank}): `;
  if(C.rank>=2)h+=`Priority routing & dossier leverage active. `;
  if(C.rank>=4)h+=`You can summon & pressure senior officials. `;
  if(C.rank>=5)h+=`Plotter watch & staff purge active. `;
  h+=`Reach <b>Rank 7</b> for full 4-front Theater Map control.</p>`;
 }
 if(C.rank>=7){
  h+=`<div class="tmap">`;
  (C.fronts||[]).forEach((f,i)=>{
   h+=`<div class="fbox"><b>${f.name}</b><small>${f.note}</small><div class="fbar"><span>HEAT ${f.heat}%</span><span>GRIP ${f.grip}%</span></div><div class="fbtns"><button onclick="frontAct(${i},'reinforce')">REINFORCE $15M</button><button onclick="frontAct(${i},'deescalate')">COOL DOWN $10M</button>${C.rank>=8?`<button onclick="frontAct(${i},'covert')">COVERT $15M</button>`:''}${C.rank>=9?`<button onclick="frontAct(${i},'strike')">STRIKE $25M</button>`:''}</div></div>`;
  });
  h+=`</div>`;
 }
 if(C.rank>=4){
  const plotters=(C.officials||[]).filter(o=>o.plotting);
  const badStaff=(C.of.st||[]).map((s,i)=>({s,i})).filter(x=>x.s.l<32);
  h+=`<p class="mut" style="margin:8px 12px 4px"><b>OFFICIALS & OUSTER WATCH</b> — Active plotters flagged: <b>${plotters.length+badStaff.length}</b></p>`;
  badStaff.forEach(({s,i})=>{
   h+=`<div class="ib"><span class="plot-tag">PLOTTING STAFF</span><b>${s.n}</b><span class="mut">morale ${s.l}</span>${C.rank>=5?`<button onclick="firePlotterStaff(${i})">FIRE PLOTTER</button>`:''}</div>`;
  });
  (C.officials||[]).forEach((o,i)=>{
   h+=`<div class="ib">${o.plotting?`<span class="plot-tag">PLOTTING OUSTER</span>`:`<span class="kd">${o.dept.toUpperCase()}</span>`}<b>${o.title} (${o.name})</b><span class="mut">loyalty ${o.loyalty}%</span><button onclick="offControl(${i},'summon')">SUMMON $10M</button>${o.plotting?`<button onclick="startScene('confront',${i})">CONFRONT</button>`:''}${C.rank>=7?`<button onclick="offControl(${i},'fire_off')">FIRE OFFICIAL</button>`:''}${C.rank>=8?`<button onclick="offControl(${i},'reassign')">RESHUFFLE</button>`:''}</div>`;
  });
 }
 return cHtml+h;
}

function ensureV12(){
 if(!C)return;
 C.protege=C.protege??null;
 C.bldgLv=C.bldgLv??0;
 C.decrees=C.decrees??[];
 C.scene=C.scene??null;
}

function startScene(kind,arg){
 ensureV12();
 if(kind==='confront'){const o=(C.officials||[])[arg];startJuggle('confront','CONFRONT: '+(o?o.title.toUpperCase():'OFFICIAL'),o?o.name:'');return}
 if(kind==='press'){startJuggle('press','PRESS CONFERENCE // LIVE ROOM','Press Pool');return}
 if(kind==='hearing'){startJuggle('hearing','OVERSIGHT COMMITTEE HEARING','Committee Chair');return}
 ensureV12();
 if(kind==='confront'){
  const o=(C.officials||[])[arg];if(!o)return;
  C.scene={
   kind:'confront',offIdx:arg,title:'CLOSED-DOOR CONFRONTATION: '+o.title.toUpperCase(),
   step:0,maxSteps:3,tension:50,
   lines:[`${o.name} (${o.title}) sits across the desk looking tense: "Word around the corridor is you're losing grip on the files. Some of us think a change at the top might steady things."`]
  };
 }else if(kind==='press'){
  C.scene={
   kind:'press',title:'PRESS BRIEFING ROOM // LIVE QUESTIONS',
   step:0,maxSteps:3,heatDelta:0,
   lines:['White House and intelligence correspondents lean forward. First question: "Director, rumors are circulating about backroom friction and oversight pressure—is your command solid?"']
  };
 }else if(kind==='hearing'){
  C.scene={
   kind:'hearing',title:'OVERSIGHT COMMITTEE // BACK-AND-FORTH HEARING',
   step:0,maxSteps:3,pressure:50,
   lines:['The committee chair adjusts their spectacles: "Let’s walk through your recent calls, authorizations, and how your office handled accountability. Explain yourself plainly."']
  };
 }
 desk.k=null;desk();save();
}

function stepScene(choice){
 ensureV12();
 const sc=C.scene;if(!sc)return;
 sc.step++;
 if(sc.kind==='confront'){
  const o=(C.officials||[])[sc.offIdx];
  if(choice==='hardball'){
   sc.tension=clamp(sc.tension+20);
   sc.lines.push(`You slide their own memo across the table: "Push one more whisper and your budget line evaporates." ${o?o.name:'The official'} swallows hard as the room goes quiet.`);
   if(sc.step>=sc.maxSteps){
    if(o){o.plotting=false;o.loyalty=clamp(o.loyalty+15);}
    C.rep=clampRep(C.rep+6);
    log('CONFRONTATION SETTLED: You stared down the plotter. Loyalty recovered and the ouster talk stops.','ok');
    C.scene=null;
   }
  }else if(choice==='deal'){
   sc.lines.push(`You lower your voice: "Back me publicly this month and I'll protect your division's funding." A wary nod passes across the desk.`);
   if(sc.step>=sc.maxSteps){
    if(C.bud>=10)C.bud-=10;
    if(o){o.plotting=false;o.loyalty=clamp(o.loyalty+22);}
    C.sc.heat=clamp(C.sc.heat+8);C.sc.cause='cutting a quiet backroom deal with a rival official';
    log('DEAL STRUCK: You bought off the plot with quiet concessions. Scandal heat +8.','bad');
    C.scene=null;
   }
  }else{
   if(sc.step>=sc.maxSteps){
    if(o){
     const wasPlot=o.plotting;
     o.name='Acting '+o.name.split(' ').pop();o.plotting=false;o.loyalty=72;
     C.rep=clampRep(C.rep+(wasPlot?5:-2));
     log(`REMOVED IN CONFRONTATION: You dismissed ${o.title} on the spot and named an acting replacement.`,'ok');
    }
    C.scene=null;
   }else{
    sc.lines.push(`You tell them to pack their things—they stammer and ask if you really mean right now.`);
   }
  }
 }else if(sc.kind==='press'){
  if(choice==='stoic'){
   sc.heatDelta-=3;C.rep=clampRep(C.rep+3);
   sc.lines.push('You answer calmly: "Crises test nerves; our protocols don’t bend to rumor." Reporters scribble furiously as the next question comes.');
  }else if(choice==='dry'){
   sc.heatDelta+=2;
   sc.lines.push('You offer a dry smile: "If I commented on every hallway theory, I wouldn’t have time to run the agency." Half the room laughs; two hawks frown.');
  }else{
   sc.heatDelta+=6;S.p=clamp(S.p+3);
   sc.lines.push('You hit the podium hard: "Anyone questioning our readiness can put their name on the record." The press pool goes pin-drop silent.');
  }
  if(sc.step>=sc.maxSteps){
   C.sc.heat=clamp(C.sc.heat+Math.max(0,sc.heatDelta));
   if(sc.heatDelta>0)C.sc.cause='aggressive press-room remarks';
   log(`PRESS CONFERENCE CONCLUDED: Headlines run across morning editions. (Net heat shift: ${sc.heatDelta>=0?'+':''}${sc.heatDelta})`,sc.heatDelta>4?'bad':'ok');
   C.scene=null;
  }
 }else if(sc.kind==='hearing'){
  if(choice==='defend'){
   sc.pressure=clamp(sc.pressure-12);
   sc.lines.push('You walk the panel through the timeline step by step, pointing to written logs and standing orders.');
  }else if(choice==='leverage'){
   sc.pressure=clamp(sc.pressure-8);
   sc.lines.push('You remind the panel—politely, between the lines—how much classified exposure sits behind closed doors.');
   C.sc.heat=clamp(C.sc.heat+5);C.sc.cause='leaning on oversight members during a hearing';
  }else{
   sc.pressure=clamp(sc.pressure+15);
   sc.lines.push('The counsel presses harder on your phrasing as tension in the hearing chamber rises.');
  }
  if(sc.step>=sc.maxSteps){
   if(sc.pressure<=45){
    C.rep=clampRep(C.rep+5);
    log('HEARING PASSED: You navigated the back-and-forth exchange without losing ground.','ok');
   }else{
    C.rep=clampRep(C.rep-6);C.sc.heat=clamp(C.sc.heat+10);
    log('HEARING STRAIN: Tough questioning left marks on your record and added +10 scandal heat.','bad');
   }
   C.scene=null;
  }
 }
 desk.k=null;desk();save();
}

function selectProtege(idx){
 ensureV12();
 if(C.rank<2){log('Reach Deputy Director of Operations (Rank 2+) to take on a protégé.');return}
 if(idx==='none'){C.protege=null;log('You decide not to take on a protégé right now.');desk.k=null;desk();save();return}
 const c=(C.pl.col||[])[idx];if(!c)return;
 C.protege={name:c.n,dept:AG[c.a],bond:c.b,rankLv:1};
 log(`PROTÉGÉ SELECTED: You take ${c.n} (${AG[c.a]}) under your wing as your protégé.`,'ok');
 desk.k=null;desk();save();
}

function protegeAct(act){
 ensureV12();
 const pr=C.protege;if(!pr)return;
 if(act==='coach'){
  if(C.pl.ft<1){log('Need 1 free time to coach your protégé.');return}
  C.pl.ft--;pr.bond=clamp(pr.bond+12);pr.rankLv=Math.min(5,pr.rankLv+1);C.rep=clampRep(C.rep+4);
  log(`PROTÉGÉ COACHING: You spend an afternoon walking ${pr.name} through high-stakes briefs. (Protégé tier L${pr.rankLv}, Rep +4)`,'ok');
 }else if(act==='shield'){
  if(C.bud<10){log('Need $10M to shield your protégé.');return}
  C.bud-=10;pr.bond=clamp(pr.bond+15);C.sc.heat=clamp(C.sc.heat+5);C.sc.cause='shielding protégé '+pr.name;
  log(`SHIELDED PROTÉGÉ: You absorb the heat for ${pr.name}'s slip-up behind closed doors.`,'ok');
 }else if(act==='release'){
  log(`You release ${pr.name} from protégé duties. They continue on their own path.`);
  C.protege=null;
 }
 desk.k=null;desk();save();
}

function hideFitnessMethod(method){
 ensureV12();
 const P=C.pl;
 if(method==='lab_swap'){
  if(C.bud<8){log('Need $8M to arrange a lab-sample swap.');return}
  C.bud-=8;P.fitHide=5;C.sc.heat=clamp(C.sc.heat+7);C.sc.cause='swapping medical lab samples';
  log('BEHIND THE SCENES [Lab Swap]: A friendly technician swaps your treadmill/stress sample with an older baseline card. Fitness hidden for 5 months.','bad');
 }else if(method==='med_log'){
  if(C.rank<3){log('Requires Rank 3+ to alter medical records.');return}
  P.fitHide=6;C.sc.heat=clamp(C.sc.heat+9);C.sc.cause='editing physical readiness logs';
  log('BEHIND THE SCENES [Records Edit]: You annotate your readiness log as "field-adjusted" so routine checks skip you for 6 months.','bad');
 }else if(method==='charm_doc'){
  P.fit=clamp((P.fit??65)+6);P.fitHide=4;
  log('BEHIND THE SCENES [Physician Charm]: You charm the examining doctor over coffee and commit to light walks. Fitness +6%, hidden for 4 months.','ok');
 }else if(method==='cheat_test'){
  P.fit=clamp((P.fit??65)+10);P.fitHide=6;
  C.sc.heat=clamp(C.sc.heat+11);C.sc.cause='cheating on the physical fitness test';
  log('BEHIND THE SCENES [Cheated on Test]: You slip out early on the run loop, shave a minute off the stopwatch, and have a buddy sign off on the push-up tally. Fitness reads +10%, hidden for 6 months (Scandal Heat +11).','bad');
 }
 desk.k=null;desk();save();
}

function clubAct(mode){
 ensureV12();
 if(C.rank<5){log('Country Club access unlocks at Rank 5+.');return}
 if(C.pl.ft<1){log('Need 1 free time for a Country Club outing.');return}
 C.pl.ft--;
 const o=pick(C.officials||newOfficials());
 if(mode==='serious'){
  C.pl.fit=clamp((C.pl.fit??65)+5);C.pl.wb=clamp(C.pl.wb+6);C.rep=clampRep(C.rep+3);
  log(`COUNTRY CLUB: You play a sharp, competitive round with ${o.name} (${o.title}), trading dry remarks between holes. (Fitness +5%, Wellbeing +6%, Rep +3)`,'ok');
 }else if(mode==='let_win'){
  o.loyalty=clamp(o.loyalty+14);o.plotting=false;C.pl.wb=clamp(C.pl.wb+5);
  log(`COUNTRY CLUB: You conveniently miss a short putt on the 18th so ${o.name} (${o.title}) takes the win. Their loyalty jumps to ${o.loyalty}%.`,'ok');
 }else{
  C.pl.wb=clamp(C.pl.wb+8);C.of.pr=(C.of.pr||0)+2;
  log(`COUNTRY CLUB: Over iced tea on the clubhouse terrace, ${o.name} shares candid gossip about who's rising and who's slipping. (Prestige +2, Wellbeing +8%)`,'ok');
 }
 desk.k=null;desk();save();
}

function upgradeBldg(){
 ensureV12();
 if(C.rank<7){log('Building & office upgrades unlock at Rank 7+.');return}
 const cost=25+(C.bldgLv*15);
 if(C.bud<cost){log(`Need $${cost}M for the next building/office upgrade.`);return}
 C.bud-=cost;C.bldgLv++;C.of.pr=(C.of.pr||0)+4;C.pl.wb=clamp(C.pl.wb+5);
 const names=['Executive Suite & Soundproofed Briefing Room','West Wing Command Atrium & Private Dining Hall','Top-Floor Penthouse & Heritage Map Gallery'];
 const label=names[Math.min(names.length-1,C.bldgLv-1)];
 log(`FACILITY UPGRADE: Completed ${label} (-$${cost}M, Prestige +4, Wellbeing +5%).`,'ok');
 desk.k=null;desk();save();
}

function renameDept(idx,honorSelf){
 ensureV12();
 if(C.rank<7){log('Requires Deputy Director General (Rank 7+) to rename departments.');return}
 if(C.bud<10){log('Need $10M for departmental rebranding.');return}
 C.bud-=10;
 const o=(C.officials||[])[idx];
 if(honorSelf){
  const label=`${AG[idx%AG.length]} — ${C.name.toUpperCase()} DIVISION`;
  C.decrees.push(`Renamed ${AG[idx%AG.length]} to honor ${C.name}`);
  C.of.pr=(C.of.pr||0)+3;C.rep=clampRep(C.rep+4);C.pl.wb=clamp(C.pl.wb+4);
  log(`DEPARTMENT RENAMED: ${label}. Brass plaques go up by Friday. (Prestige +3, Rep +4, Wellbeing +4%)`,'ok');
 }else if(o){
  o.loyalty=clamp(o.loyalty+18);o.plotting=false;
  C.decrees.push(`Renamed ${o.dept} Wing in honor of ${o.name}`);
  C.of.pr=(C.of.pr||0)+2;C.rep=clampRep(C.rep+2);
  log(`DEPARTMENT RENAMED: Honored ${o.name} (${o.title}) with a wing designation. Their loyalty jumps to ${o.loyalty}%.`,'ok');
 }
 desk.k=null;desk();save();
}

function buildMonument(kind){
 ensureV12();
 if(C.rank<7){log('Requires Deputy Director General (Rank 7+) to commission monuments.');return}
 const cost=kind==='statue'?30:45;
 if(C.bud<cost){log(`Need $${cost}M to commission that monument.`);return}
 const defaultName=kind==='statue'?`The ${C.name} Memorial`:'National Watchtower Plaza';
 const raw=prompt(`Name this ${kind==='statue'?'courtyard monument':'memorial plaza'}:`,defaultName);
 if(raw===null)return;
 const name=(raw.trim()||defaultName).replace(/[<>]/g,'').slice(0,36);
 C.bud-=cost;
 C.monuments=C.monuments||[];
 if(!C.monuments.includes(name))C.monuments.push(name);
 C.decrees.push(`${name} (${kind==='statue'?'Monument':'Plaza'})`);
 if(kind==='statue'){
  C.of.pr=(C.of.pr||0)+6;S.p=clamp(S.p+4);C.rep=clampRep(C.rep+5);
  log(`MONUMENT UNVEILED: "${name}" now stands in the central courtyard. You can summon officers and network contacts to meet by it. (Prestige +6, Public +4%, Rep +5)`,'ok');
 }else{
  C.of.pr=(C.of.pr||0)+8;S.p=clamp(S.p+7);S.t=clamp(S.t+2);C.rep=clampRep(C.rep+7);
  log(`MONUMENT DEDICATED: "${name}" opens to cameras and salutes. You can summon officers and network contacts to meet by it. (Prestige +8, Public +7%, Trust +2%, Rep +7)`,'ok');
 }
 desk.k=null;desk();save();
}

function buildWarheads(){
 ensureV12();
 if(C.rank<8){log('Requires Director General (Rank 8+) to authorize strategic warhead production.');return}
 if(C.bud<35){log('Need $35M for a new strategic warhead batch.');return}
 C.bud-=35;
 C.warheads=(C.warheads||0)+1;
 S.m=clamp(S.m+8);S.r=clamp(S.r+5);S.t=clamp(S.t-4);
 C.of.pr=(C.of.pr||0)+3;
 C.decrees.push(`Strategic Arsenal Expansion Batch #${C.warheads}`);
 log(`ARSENAL EXPANDED: Completed strategic bomb batch #${C.warheads}. Deterrence readiness surges. (Readiness +8%, War Risk +5%, Trust -4%, Prestige +3)`,'bad');
 desk.k=null;desk();save();
}

function v12Html(){
 ensureV12();
 let h='';
 // Protégé section (Rank 2+)
 if(C.rank>=2){
  if(C.protege){
   const pr=C.protege;
   h+=`<div class="ib"><b>Protégé: ${pr.name}</b><span class="mut">${pr.dept} · Tier L${pr.rankLv} · Bond ${pr.bond}</span><button onclick="protegeAct('coach')">COACH (1 FT)</button><button onclick="protegeAct('shield')">SHIELD $10M</button><button onclick="protegeAct('release')">RELEASE</button></div>`;
  }else{
   const cols=(C.pl&&C.pl.col)||[];
   const opts=cols.map((c,i)=>`<button onclick="selectProtege(${i})">MENTOR ${c.n}</button>`).join('');
   h+=`<div class="ib"><b>Take on a Protégé (Optional)</b><span class="mut">Choose an officer to mentor or keep solo</span>${opts}<button onclick="selectProtege('none')">NO PROTÉGÉ</button></div>`;
  }
 }
 // Behind-the-scenes fitness cover-up choices (Rank 1+ when hiding or fitness < 50)
 if((C.pl.fit??65)<50||C.pl.fitHide>0){
  h+=`<div class="ib"><b>Behind-the-Scenes Fitness Cover</b><span class="mut">Active cover: ${C.pl.fitHide||0} mo.</span><button onclick="hideFitnessMethod('lab_swap')">SWAP LAB SAMPLE $8M</button>${C.rank>=3?`<button onclick="hideFitnessMethod('med_log')">EDIT MED LOG</button>`:''}<button onclick="hideFitnessMethod('charm_doc')">CHARM PHYSICIAN</button><button onclick="hideFitnessMethod('cheat_test')">CHEAT ON TEST</button></div>`;
 }
 // Wardrobe & Clothing Customization (Always available)
 {
  const curO=OUTFITS[C.outfit||'suit']||OUTFITS.suit;
  const modBtns=(C.gender==='female')?`<button onclick="setOutfit(null,null,'conservative')">CONSERVATIVE</button><button onclick="setOutfit(null,null,'revealing')">REVEALING</button>`:'';
  const modLabel=(C.gender==='female')?` · ${(C.outfitModesty||'conservative').toUpperCase()}`:'';
  h+=`<div class="ib"><b>Wardrobe: ${curO.name} (${(C.outfitFit||'snug').toUpperCase()}${modLabel})</b><span class="mut">Always available · ${C.gender==='female'?'Conservative favors Public/Scandal safety; Revealing trades Public/Scandal for Diplomacy/Buzz':''} Fit shifts only trigger when unfit (&lt;50%).</span><button onclick="setOutfit('suit',null)">SUIT</button><button onclick="setOutfit('dress',null)">DRESS</button><button onclick="setOutfit('blazer',null)">BLAZER</button><button onclick="setOutfit('sweater',null)">TURTLENECK</button><button onclick="setOutfit(null,'snug')">SNUG FIT</button><button onclick="setOutfit(null,'loose')">LOOSE FIT</button>${modBtns}</div>`;
 }
 // Country Club (Rank 5+)
 if(C.rank>=5){
  h+=`<div class="ib"><b>Country Club Outing (1 FT)</b><span class="mut">Play rounds & trade gossip with senior brass</span><button onclick="clubAct('serious')">PLAY SERIOUS</button><button onclick="clubAct('let_win')">LET THEM WIN</button><button onclick="clubAct('gossip')">TRADE GOSSIP</button></div>`;
 }
 // Press Conference & Back-and-Forth Hearing (Rank 6+ / Rank 7+)
 if(C.rank>=6){
  h+=`<div class="ib"><b>Media & Oversight Exchanges</b><span class="mut">Multi-step dialogue with reporters & committees</span><button onclick="startScene('press')">PRESS CONFERENCE</button>${C.rank>=7?`<button onclick="startScene('hearing')">BACK-AND-FORTH HEARING</button>`:''}</div>`;
 }
 // Facility Renovations, Department Renaming, Monuments & Arsenal (Rank 7+ / Rank 8+)
 if(C.rank>=7){
  const cost=25+(C.bldgLv*15);
  h+=`<div class="ib"><b>Renovate & Rename Buildings (Lv.${C.bldgLv})</b><span class="mut">Prestige, comfort & staff morale</span><button onclick="upgradeBldg()">RENOVATE $${cost}M</button></div>`;
  const o0=(C.officials||[])[0];
  h+=`<div class="ib"><b>Rename Departments</b><span class="mut">Honor yourself or boost an official's loyalty</span><button onclick="renameDept(0,true)">HONOR YOURSELF $10M</button>${o0?`<button onclick="renameDept(0,false)">HONOR ${o0.name} $10M</button>`:''}</div>`;
  h+=`<div class="ib"><b>Build Monuments</b><span class="mut">Shape your public legacy</span><button onclick="buildMonument('statue')">COURTYARD MONUMENT $30M</button><button onclick="buildMonument('plaza')">MEMORIAL PLAZA $45M</button></div>`;
 }
 if(C.rank>=8){
  h+=`<div class="ib"><b>Strategic Arsenal (Batches: ${C.warheads||0})</b><span class="mut">Expand deterrence stockpile</span><button onclick="buildWarheads()">BUILD BOMBS $35M</button></div>`;
 }
 if((C.decrees||[]).length){
  h+=`<div class="ib"><b>Your Legacy & Honors</b><span class="mut">${C.decrees.slice(-5).join(' · ')}</span></div>`;
 }
 return h;
}

function sceneHtml(){
 ensureV12();
 if(C.battle)return battleHtml();
 if(C.juggle)return juggleHtml();
 const sc=C.scene;
 if(!sc)return '<p class="mut" style="margin:6px 12px">No active multi-step scene. Trigger a Confrontation on a plotting official, or launch a Press Conference / Hearing at higher ranks.</p>';
 let btns='';
 if(sc.kind==='confront'){
  btns=`<button onclick="stepScene('hardball')">PRESS HARD (MEMO LEVERAGE)</button><button onclick="stepScene('deal')">CUT QUIET DEAL (-$10M)</button><button onclick="stepScene('dismiss')">DISMISS ON THE SPOT</button>`;
 }else if(sc.kind==='press'){
  btns=`<button onclick="stepScene('stoic')">STOIC STATESMAN</button><button onclick="stepScene('dry')">DRY DEFLECTION</button><button onclick="stepScene('sharp')">SHARP COUNTER</button>`;
 }else if(sc.kind==='hearing'){
  btns=`<button onclick="stepScene('defend')">WALK THROUGH LOGS</button><button onclick="stepScene('leverage')">SUBTLE LEVERAGE</button><button onclick="stepScene('push')">HOLD FIRM</button>`;
 }
 if(sc.kind==='summit_fit'){
  btns=`<button onclick="stepSummit('bribe_sov')">BRIBE FOREIGN ATTACHÉ (-$20M)</button><button onclick="stepSummit('wardrobe')">WARDROBE CHANGE & RESET (-$8M)</button><button onclick="stepSummit('ignore')">IGNORE & PRESS ON</button>`;
 }else if(sc.kind==='summit'){
  btns=`<button onclick="stepSummit('accord')">DE-ESCALATION ACCORD</button><button onclick="stepSummit('hardline')">HARDLINE WARNING</button><button onclick="stepSummit('leak')">LEAK FLATTERING SNIPPET</button>`;
 }
 return `<div class="scenebox"><h4>${sc.title} (Round ${Math.min(sc.step+1,sc.maxSteps)}/${sc.maxSteps})</h4>${sc.lines.map(l=>`<div class="logline">${l}</div>`).join('')}<div class="sopts">${btns}</div></div>`;
}

const newWorldFeed=()=>[
 {user:'Dir. K. Vance',rank:'Chair of the Joint Security Council',dept:'Special Projects Desk',note:'Shifted Arctic radar patrols to quiet watch.'},
 {user:'Dep. M. Okafor',rank:'Deputy Director General',dept:'Midnight Watch Division',note:'Approved a joint telemetry audit with allied stations.'},
 {user:'Coord. J. Lindqvist',rank:'National Security Coordinator',dept:'External Affairs Unit',note:'Warned departments to tighten budget requests this quarter.'}
];

function ensureV16(){
 if(!C)return;
 C.customDept=C.customDept??'';
 C.sharedDir=C.sharedDir??[];
 C.worldFeed=C.worldFeed??newWorldFeed();
 C.summits=C.summits??0;
 C.twistCd=C.twistCd??0;
}

function setCustomDept(){
 ensureV16();
 const inp=$('cdept-in');
 const raw=inp?inp.value.trim():'';
 if(!raw){log('Type a custom department name first.');return}
 // Basic length & clean-up filter for shared-world safety
 const cleaned=raw.replace(/[<>]/g,'').slice(0,32);
 C.customDept=cleaned;
 C.of.pr=(C.of.pr||0)+2;
 C.worldFeed.unshift({user:me(),rank:RANKS[C.rank].t,dept:cleaned,note:`Established the ${cleaned} division.`});
 C.worldFeed=C.worldFeed.slice(0,6);
 log(`CUSTOM DEPARTMENT ESTABLISHED: "${cleaned}" now appears across your memos, directives, and the shared world feed.`,'ok');
 desk.k=null;desk();save();
}

function startSummit(city){
 ensureV16();
 if(C.rank<4){log('Foreign meetings & diplomatic summits unlock at Rank 4+.');return}
 if(C.bud<12){log('Need $12M to arrange travel and security for a summit.');return}
 C.bud-=12;C.summits=(C.summits||0)+1;
 startJuggle('summit',`DIPLOMATIC SUMMIT // ${city.toUpperCase()}`,city+' Envoy');
}

function stepSummit(choice){
 ensureV16();
 const sc=C.scene;if(!sc)return;
 sc.step++;
 if(sc.kind==='summit_fit'){
  if(choice==='bribe_sov'){
   if(C.bud>=20)C.bud-=20;
   C.sc.heat=clamp(C.sc.heat+22);C.sc.cause='bribing foreign officials to hush summit rumors';
   S.t=clamp(S.t+6);C.rep=clampRep(C.rep+3);
   sc.lines.push('Behind a closed door you slip an envelope to a foreign attaché so the press pool "forgets" the hallway stumble. (Scandal Heat +22, Trust +6%)');
  }else if(choice==='wardrobe'){
   if(C.bud>=8)C.bud-=8;
   const caught=R()<0.5;
   C.sc.heat=clamp(C.sc.heat+(caught?18:10));
   C.sc.cause=caught?'being caught staging a summit wardrobe cover-up':'suspicious wardrobe changes to hide poor fitness';
   if(caught){
    C.rep=clampRep(C.rep-6);S.t=clamp(S.t-4);
    sc.lines.push('A sharp-eyed photographer catches your hasty jacket swap in the stairwell. The next morning, whispers follow you into the plenary hall. (Scandal Heat +18, Rep -6, Trust -4%)');
    pend.push(ev('pers','SUMMIT PHOTO LEAK // '+sc.city.toUpperCase(),`The photographer from ${sc.city} reaches out through an intermediary: pay $15M to buy the negatives, face the press, or pull strings to seal the story.`,'Cover-ups rarely stay quiet once a camera catches the moment.',[['BUY THE NEGATIVES (-$15M)','Kill the photo before the morning edition.',0,0,0,0],['STONEWALL THE PRESS','Deny everything and take the heat.',0,0,0,0],['PULL STRINGS','Use your office to suppress the piece.',0,0,0,0]],[1,-5,2],'bm'));
   }else{
    C.pl.fit=clamp((C.pl.fit??65)+6);C.pl.wb=clamp(C.pl.wb+6);
    sc.lines.push('You pull off the tailored jacket swap and iced coffee reset. Most delegates seem satisfied, though a few aides keep quiet notes. (Fitness +6%, Wellbeing +6%, Scandal Heat +10)');
   }
  }else{
   S.t=clamp(S.t-4);C.rep=clampRep(C.rep-4);
   sc.lines.push('You ignore the whispers and power through the talking points. The envoy looks unimpressed—and a quiet aide snaps a photo from the gallery.');
   C.summitBlackmail={city:sc.city,who:'Foreign Attaché'};
   pend.push(ev('pers','CONFIDENTIAL LEVERAGE // '+sc.city.toUpperCase(),`A courier delivers an unmarked envelope from your ${sc.city} trip. Inside is a grainy photo of you struggling up the stairwell, along with a note: "Cooperate on our next watch request—or this hits the press."`,'Private leverage thrives in the gap between appearances and the record.',[['PAY OFF THE SOURCE (-$15M)','Quietly bury the photo and close the leak.',0,0,0,0],['COUNTER-LEAK & DENY','Get ahead of the story and take the reputation hit.',0,0,0,0],['CONCEDE A FAVOR','Keep the photo buried by easing pressure at the next cable.',0,0,0,0]],[2,-6,-2],'bm'));
   log(`FOLLOW-UP ALERT: Someone from the ${sc.city} summit is using your fitness photo as blackmail. Check your Inbox.`,'bad');
  }
  if(sc.step>=sc.maxSteps){
   log(`SUMMIT CONCLUDED (${sc.city}): Delegation heads home with mixed cables and fresh gossip.`,'ok');
   C.scene=null;
  }
 }else if(sc.kind==='summit'){
  if(choice==='accord'){
   S.t=clamp(S.t+8);S.r=clamp(S.r-6);C.rep=clampRep(C.rep+6);
   sc.lines.push('You draft a quiet de-escalation memo. Both delegations agree to keep the hotline warm. (Trust +8%, War Risk -6%, Rep +6)');
  }else if(choice==='hardline'){
   S.m=clamp(S.m+6);S.r=clamp(S.r+5);S.p=clamp(S.p+4);
   sc.lines.push('You deliver a stern warning and refuse concessions. Headlines back home call you tough, though tensions tick up. (Readiness +6%, Public +4%, War Risk +5%)');
  }else{
   C.of.pr=(C.of.pr||0)+4;C.sc.heat=clamp(C.sc.heat+5);C.sc.cause='leaking summit talking points to reporters';
   sc.lines.push('You leak a flattering snippet to friendly correspondents on the flight out. (Prestige +4, Scandal Heat +5)');
  }
  if(sc.step>=sc.maxSteps){
   log(`FOREIGN MEETING COMPLETE (${sc.city}): Summit cables circulate through Washington.`,'ok');
   C.scene=null;
  }
 }
 desk.k=null;desk();save();
}

function busyworkAct(kind){
 ensureV16();
 if(C.rank<4){log('High-level busywork unlocks at Rank 4+.');return}
 if(kind==='turf'){
  C.of.pr=(C.of.pr||0)+3;L[PEN]=clamp(L[PEN]+3);L[CIA]=clamp(L[CIA]-2);
  log('TURF WAR MEDIATED: Settled a corridor feud over satellite tasking between rival desks. (Prestige +3, Pentagon +3, CIA -2)','ok');
 }else if(kind==='veto'){
  C.rep=clampRep(C.rep+4);S.r=clamp(S.r-2);
  log('SUBORDINATE PITCH VETOED: Killed an overly ambitious proposal involving painted radar decoys. (Rep +4, War Risk -2%)','ok');
 }else if(kind==='vip'){
  if(C.bud<5){log('Need $5M for VIP hosting.');return}
  C.bud-=5;L[WH]=clamp(L[WH]+6);C.pl.wb=clamp(C.pl.wb+3);
  log('VIP REQUEST HANDLED: Hosted a private briefing tour for a visiting senator. (White House +6, Wellbeing +3%)','ok');
 }else if(kind==='audit'){
  C.bud+=8;C.sc.heat=clamp(C.sc.heat-3);
  log('INTERNAL AUDIT: Uncovered misplaced discretionary vouchers and reclaimed +$8M while lowering scandal heat.','ok');
 }else if(kind==='declass'){
  S.p=clamp(S.p+5);S.t=clamp(S.t+3);C.rep=clampRep(C.rep+3);
  log('DECLASSIFICATION REVIEW: Released old non-sensitive observatory memos. Public +5%, Trust +3%, Rep +3.','ok');
 }else if(kind==='drill'){
  S.m=clamp(S.m+5);C.pl.fit=clamp((C.pl.fit??65)+2);
  log('SNAP READINESS DRILL: Caught the night watch slightly off-guard—response times sharpened. (Readiness +5%, Fitness +2%)','ok');
 }
 desk.k=null;desk();save();
}

function triggerMilestoneTwist(){
 ensureV16();
 if(C.rank<5){log('Milestone twists trigger at Rank 5+.');return}
 const twists=[
  {t:'SURPRISE BUDGET AUDIT',m:'An independent auditor walks into your wing demanding receipts for discretionary spending. You smooth things over, losing -$10M but clearing suspicion.',fn:()=>{C.bud=Math.max(0,C.bud-10);C.sc.heat=Math.max(0,C.sc.heat-8);}},
  {t:'RIVAL BLOC SHAKEUP',m:'A leadership reshuffle across the bloc sends mixed signals through every embassy. War risk ticks +4%, trust drops -3%, but your reputation rises +5 for staying steady.',fn:()=>{S.r=clamp(S.r+4);S.t=clamp(S.t-3);C.rep=clampRep(C.rep+5);}},
  {t:'WHISTLEBLOWER RUMOR',m:'A junior clerk whispers that a rival office is leaking notes to the press. Your loyalty watch is updated.',fn:()=>{C.of.pr=(C.of.pr||0)+3;if((C.officials||[]).length)C.officials[0].plotting=true;}},
  {t:'ATOMIC-FLASH FALSE ALARM',m:'Observatory telemetry spikes in heavy-element decay lines, briefly mimicking a nuclear detonation. Ready to explain the merger?',fn:()=>{S.r=clamp(S.r+6);C.rep=clampRep(C.rep+4);}},
  {t:'DEFECTION CABLE',m:'A mid-level attaché slips into a neutral embassy offering encrypted theater maps for asylum.',fn:()=>{S.m=clamp(S.m+5);S.t=clamp(S.t-2);C.of.pr=(C.of.pr||0)+4;}},
  {t:'CONGRESSIONAL SUBPOENA',m:'A surprise committee subpoena demands your last quarter of travel and summit wardrobe receipts.',fn:()=>{C.sc.heat=clamp(C.sc.heat+10);C.sc.cause='congressional subpoena over summit spending';}}
 ];
 const tw=pick(twists);tw.fn();
 log(`MILESTONE TWIST — ${tw.t}: ${tw.m}`,'bad');
 desk.k=null;desk();save();
}

const SUMMIT_CITIES=['Geneva','Vienna','Reykjavik','Helsinki','Tokyo','Zurich','Oslo','Bern'];

function ensureV17(){
 if(!C)return;
 C.serverId=C.serverId??'';
 C.theater=C.theater??'';
 C.sfClimax=C.sfClimax??0;
 C.wargame=C.wargame??null;
}

function joinDivision(){
 ensureV16();
 const inp=$('jdept-in');
 const raw=inp?inp.value.trim():'';
 if(!raw){log('Enter a department name or paste a texted division invite first.');return}
 let deptName='',leaderName='Director',leaderRank=5,leaderRankTitle='Director of Crisis Operations',directiveText='';
 let incomingTheater='';
 if(raw.includes('|')&&raw.toUpperCase().includes('DEPT:')){
  const parts={};
  raw.split('|').forEach(seg=>{
   const idx=seg.indexOf(':');
   if(idx>-1)parts[seg.slice(0,idx).trim().toUpperCase()]=seg.slice(idx+1).trim();
  });
  deptName=(parts.DEPT||'Special Division').replace(/[<>]/g,'').slice(0,32);
  leaderName=(parts.OFFICER||'Director').replace(/[<>]/g,'').slice(0,24);
  leaderRank=Number(parts.RANK_NUM)||5;
  leaderRankTitle=(parts.RANK||'Director of Crisis Operations').replace(/[<>]/g,'').slice(0,36);
  directiveText=parts.DIRECTIVE&&parts.DIRECTIVE!=='None'?parts.DIRECTIVE.replace(/[<>]/g,'').slice(0,120):'';
  incomingTheater=(parts.THEATER||'').replace(/[<>]/g,'').slice(0,140);
  // Import full roster if present, enforcing at most ONE Supreme Security Director (rank 9)
  if(parts.ROSTER){
   let supremeClaimed=(C.rank===9);
   const imported=[];
   parts.ROSTER.split(';').forEach(entry=>{
    const [u,rRaw,d,n]=entry.split('~');
    if(!u)return;
    let rn=Number(rRaw);if(isNaN(rn))rn=4;
    const isSelf=(u===C.name||u===me());
    if(rn===9&&!isSelf){
     if(supremeClaimed){rn=8;}else{supremeClaimed=true;}
    }
    imported.push({
     user:u.replace(/[<>]/g,'').slice(0,24),
     rankNum:rn,
     rank:RANKS[rn]?RANKS[rn].t:'Senior Officer',
     dept:(d||deptName).replace(/[<>]/g,'').slice(0,32),
     note:(n||'Active.').replace(/[<>]/g,'').slice(0,100)
    });
   });
   if(imported.length)C.worldFeed=imported.slice(0,12);
  }
 }else{
  deptName=raw.replace(/[<>]/g,'').slice(0,32);
  directiveText=`${leaderName} (${deptName}) coordinates cross-desk watch duties.`;
 }
 C.customDept=deptName;
 if(!C.worldFeed.some(x=>x.dept===deptName&&x.user===leaderName)){
  let rn=leaderRank;
  if(rn===9&&(C.rank===9||C.worldFeed.some(x=>x.rankNum===9||x.rank===RANKS[9].t)))rn=8;
  C.worldFeed.unshift({user:leaderName,rankNum:rn,rank:RANKS[rn]?RANKS[rn].t:leaderRankTitle,dept:deptName,note:directiveText||'Active division.'});
  C.worldFeed=C.worldFeed.slice(0,12);
 }
 if(incomingTheater){
  C.theaterLog=C.theaterLog||[];
  C.theaterLog.unshift(incomingTheater);
  C.theaterLog=C.theaterLog.slice(0,6);
  const isLoss=incomingTheater.toUpperCase().includes('DEFEAT');
  pend.push(ev('pers','DIVISION THEATER DISPATCH',`Update from ${deptName}: "${incomingTheater}". ${isLoss?'Subordinates are unsettled by the setback—consider a vote on leadership or stabilize morale.':'Morale rises across forward desks following the result.'}`,'What happens at the top ripples down to every desk in the division.',isLoss?[['VOTE TO KEEP LEADERSHIP','Back the current Supreme Security Director.',0,0,0,0],['VOTE TO EJECT LEADERSHIP','Call a no-confidence vote.',0,0,0,0]]:[['ACKNOWLEDGE & BRIEF STAFF','Share the dispatch with your desk.',0,0,0,0]],isLoss?[2,-1]:[2],'tvote'));
 }
 if(directiveText&&leaderRank>C.rank){
  pend.push(ev('pers','DIVISION DIRECTIVE // '+deptName.toUpperCase(),`Directive from ${leaderName} (${leaderRankTitle}, ${deptName}): "${directiveText}"`,'Higher-ranked division leads can route orders to desks within their division.',[['COMPLY WITH DIRECTIVE','Follow the order and build standing.',0,0,0,0],['PUSH BACK / OBJECT','File a formal objection and protect your turf.',0,0,0,0]],[4,-2],'rev'));
  log(`JOINED DIVISION [${deptName}] & received directive from ${leaderName}.`,'ok');
 }else{
  log(`JOINED DIVISION [${deptName}]: You are now operating under ${deptName}.`,'ok');
 }
 desk.k=null;desk();save();
}

function makeDivisionInvite(){
 ensureV16();
 const dept=C.customDept||'Joint Strategic Analysis Center';
 const dir=C.rank>=5?`${me()} (${dept}) orders a readiness review across the division.`:'None';
 // Ensure only ONE Supreme Security Director (rank 9) in the shared roster
 const members=[];
 let hasSupreme=false;
 if(C.rank===9){hasSupreme=true;}
 members.push({u:C.name,r:C.rank,t:RANKS[C.rank].t,d:dept,n:dir==='None'?'Active.':dir});
 (C.worldFeed||[]).forEach(w=>{
  if(w.user===me()||w.user===C.name||w.user.endsWith(' '+C.name))return;
  let rn=typeof w.rankNum==='number'?w.rankNum:(RANKS.findIndex(x=>x.t===w.rank));
  if(rn<0)rn=4;
  if(rn===9){
   if(hasSupreme){rn=8;}else{hasSupreme=true;}
  }
  members.push({u:w.user,r:rn,t:RANKS[rn]?RANKS[rn].t:(w.rank||'Senior Officer'),d:w.dept||dept,n:w.note||'Active.'});
 });
 const latestTheater=(C.theaterLog&&C.theaterLog[0])?C.theaterLog[0]:'';
 const rosterStr=members.map(m=>`${m.u}~${m.r}~${m.d}~${m.n.replace(/[|;~]/g,' ')}`).join(';');
 return `DEPT: ${dept} | OFFICER: ${C.name} | RANK_NUM: ${C.rank} | RANK: ${RANKS[C.rank].t} | DIRECTIVE: ${dir} | THEATER: ${latestTheater.replace(/[|;]/g,' ')} | ROSTER: ${rosterStr}`;
}

function exportWorldPacket(){
 const txt=makeDivisionInvite();
 prompt('Copy and text this division invite to anyone so they can join your department:',txt);
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(txt).then(()=>log('DIVISION INVITE COPIED: Text this line to someone so they can join your department.','ok')).catch(()=>{});
 }
}

function importWorldPacket(){
 const raw=prompt('Paste a texted division invite or type a department name to join:');
 if(!raw)return;
 const inp=$('jdept-in');
 if(inp)inp.value=raw.trim();
 joinDivision();
}

function swHtml(){
 ensureV16();ensureV17();
 const cd=C.customDept||'Joint Strategic Analysis Center';
 let h=`<div class="ib"><b>${cd}</b><span class="mut">Your Division</span><input id="cdept-in" maxlength="32" placeholder="Name or rename your department..." value="${C.customDept||''}" style="background:#07100f;border:1px solid var(--l);color:var(--g);padding:4px 8px;font:inherit;font-size:10px;width:195px"><button onclick="setCustomDept()">SAVE DIVISION</button><button onclick="exportWorldPacket()">TEXT INVITE</button></div>`;
 h+=`<div class="ib"><b>Join Another Division</b><span class="mut">Type a department name or paste a texted invite</span><input id="jdept-in" maxlength="140" placeholder="Department name or texted invite..." style="background:#07100f;border:1px solid var(--l);color:var(--g);padding:4px 8px;font:inherit;font-size:10px;width:210px"><button onclick="joinDivision()">JOIN DIVISION</button><button onclick="importWorldPacket()">PASTE INVITE</button></div>`;
 if((C.worldFeed||[]).length){
  h+=`<p class="mut" style="margin:6px 12px 2px"><b>DIVISION ROSTER & DISPATCHES</b></p>`;
  const mons=C.monuments||[];
  C.worldFeed.forEach((w,wi)=>{
   const isSelf=(w.user===me()||w.user===C.name||w.user.endsWith(' '+C.name));
   const mBtn=mons.length?`<button onclick="summonNetwork(${wi},'${mons[mons.length-1].replace(/'/g,"\\'")}')">MEET AT ${mons[mons.length-1].toUpperCase()}</button>`:'';
   h+=`<div class="ib"><span class="kd">${w.dept}</span><b>${w.user}${isSelf?' (YOU)':''}</b><span class="mut">${w.rank} — ${w.note}</span>${isSelf?'':`<button onclick="summonNetwork(${wi},'')">SUMMON</button>${mBtn}`}</div>`;
  });
 }
 if(C.rank<7){
  const fOpts=(C.fronts||newFronts()).map(f=>`<button onclick="assignTheater('${f.id}')">${f.id.replace('_',' ')}</button>`).join('');
  h+=`<div class="ib"><b>Assigned Theater</b><span class="mut">Post: <b>${C.theater||'Headquarters'}</b></span>${fOpts}</div>`;
 }
 if(C.wargame){
  const wg=C.wargame;
  h+=`<div class="wg-box"><h4>ACTIVE THEATER ENGAGEMENT (Phase ${wg.round}/${wg.maxRounds})</h4><div class="wg-grid"><div class="wg-stat">YOUR FORCES<b>${wg.playerScore}</b></div><div class="wg-stat">OPPOSING FORCES<b>${wg.oppScore}</b></div></div><div class="mut">${wg.log.slice(-2).join(' | ')}</div><div class="sopts"><button onclick="stepWarGame('flank')">FLANK</button><button onclick="stepWarGame('feint')">RADAR FEINT</button><button onclick="stepWarGame('fortify')">FORTIFY</button><button onclick="stepWarGame('cyber')">TELEMETRY SPOOF</button></div></div>`;
 }
 if(!C.sfClimax){
  h+=`<div class="ib"><b>★ Priority Observatory Flash</b><span class="mut">Anomalous deep-space signal arriving</span><button onclick="triggerStarfallClimax()">OPEN ALERT</button></div>`;
 }
 if(C.rank>=4){
  const sBtns=SUMMIT_CITIES.slice(0,6).map(city=>`<button onclick="startSummit('${city}')">${city.toUpperCase()}</button>`).join('');
  h+=`<div class="ib"><b>Diplomatic Summits ($12M)</b><span class="mut">Concluded: ${C.summits||0}</span>${sBtns}</div>`;
 }else{
  h+=`<p class="mut" style="margin:6px 12px">Senior clearance (Rank 4+) unlocks overseas diplomatic summits.</p>`;
 }
 return h;
}

function summonNetwork(idx,customSpot){
 ensureV16();ensureV17();ensureCampus();
 const w=(C.worldFeed||[])[idx];if(!w)return;
 if(w.user===me()||w.user===C.name||w.user.endsWith(' '+C.name)){log('You cannot summon yourself to a meeting.','bad');return}
 const venue=customSpot||(C.campus&&C.campus.meetSpot)||'';
 startJuggle('net_meet',`MEETING: ${w.user.toUpperCase()}${venue?' AT '+venue.toUpperCase():''}`,w.user);
}

function stepNetMeet(choice){
 const sc=C.scene;if(!sc)return;
 sc.step++;
 const loc=sc.spot?`beside ${sc.spot}`:`across the conference table`;
 if(choice==='align'){
  C.rep=clampRep(C.rep+5);S.t=clamp(S.t+3);
  sc.lines.push(`You align priorities ${loc}. ${sc.user} agrees to coordinate cables through ${C.customDept||'your division'}. (Rep +5, Trust +3%)`);
 }else if(choice==='pressure'){
  C.of.pr=(C.of.pr||0)+4;C.rep=clampRep(C.rep+2);
  sc.lines.push(`You remind ${sc.user} ${loc} who sets the watch priorities. They nod tightly and promise compliance. (Prestige +4, Rep +2)`);
 }else{
  C.pl.wb=clamp(C.pl.wb+6);C.rep=clampRep(C.rep+3);
  sc.lines.push(`You trade dry observations about the leadership climate ${loc} and part on warmer terms. (Wellbeing +6%, Rep +3)`);
 }
 if(sc.step>=sc.maxSteps){
  log(`NETWORK MEETING CONCLUDED with ${sc.user}${sc.spot?' at '+sc.spot:''}.`,'ok');
  C.scene=null;
 }
 desk.k=null;desk();save();
}

function syncRosterRank(prevRank){
 if(!C)return;
 C.worldFeed=C.worldFeed||newWorldFeed();
 const myIdx=C.worldFeed.findIndex(w=>w.user===C.name||w.user.endsWith(' '+C.name));
 if(myIdx>=0){
  C.worldFeed[myIdx].user=me();
  C.worldFeed[myIdx].rankNum=C.rank;
  C.worldFeed[myIdx].rank=RANKS[C.rank].t;
  C.worldFeed[myIdx].dept=C.customDept||C.worldFeed[myIdx].dept||'Joint Strategic Analysis Center';
 }else{
  C.worldFeed.unshift({user:me(),rankNum:C.rank,rank:RANKS[C.rank].t,dept:C.customDept||'Joint Strategic Analysis Center',note:'Active on roster.'});
 }
 // If player was Supreme Security Director (9) and lost the seat, appoint a replacement or bot filler
 if(prevRank===9&&C.rank<9){
  const hasSup=C.worldFeed.some((w,idx)=>idx!==myIdx&&(w.rankNum===9||w.rank===RANKS[9].t));
  if(!hasSup){
   const cand=C.worldFeed.find(w=>!(w.user===me()||w.user===C.name||w.user.endsWith(' '+C.name)));
   if(cand){
    cand.rankNum=9;cand.rank=RANKS[9].t;cand.note='Assumed acting command as Supreme Security Director.';
    log(`ROSTER UPDATE: ${cand.user} steps in as Supreme Security Director until another appointment is confirmed.`,'bad');
   }else{
    C.worldFeed.unshift({user:'Acting Dir. V. Mercer',rankNum:9,rank:RANKS[9].t,dept:'Executive Council',note:'Acting filler holding Supreme Security Director post.'});
   }
  }
 }
 // Check if TWO people hold Rank 9 simultaneously -> trigger tie-break meeting!
 const supremes=C.worldFeed.filter(w=>w.rankNum===9||w.rank===RANKS[9].t);
 if(supremes.length>1&&!C.juggle&&!C.scene){
  const rival=supremes.find(w=>!(w.user===me()||w.user===C.name||w.user.endsWith(' '+C.name)))||supremes[1];
  startJuggle('tiebreak',`CONTESTED SEAT: ${rival.user.toUpperCase()} vs ${me().toUpperCase()}`,rival.user);
  log(`PROMOTION TIE: Both you and ${rival.user} hold Supreme Security Director rank. Settle it in a meeting!`,'bad');
 }
}


const OUTFITS={
 suit:{name:'Charcoal Executive Suit',snug:'The tailored jacket and trousers sit snug across the chest and waist.',loose:'The suit hangs a bit loose around the shoulders and cuffs.'},
 dress:{name:'Structured Sheath Dress',snug:'The dress sits tight through the bodice and midriff as you sit down.',loose:'The dress drapes loosely around the waist and sleeves.'},
 blazer:{name:'Double-Breasted Blazer',snug:'The buttoned blazer pulls slightly at the middle when you lean forward.',loose:'The blazer sits oversized and boxy along the arms.'},
 sweater:{name:'Fine-Knit Turtleneck',snug:'The knit hugs the torso and collar tightly under the conference lights.',loose:'The knit looks relaxed and slightly slouchy at the neckline.'}
};

function setOutfit(outfit,fit,modesty){
 ensureV12();
 if(outfit)C.outfit=outfit;
 if(fit)C.outfitFit=fit;
 if(modesty)C.outfitModesty=modesty;
 if(C.juggle){
  C.juggle.outfit=C.outfit;
  C.juggle.outfitFit=C.outfitFit;
  C.juggle.outfitModesty=C.outfitModesty;
 }
 const o=OUTFITS[C.outfit]||OUTFITS.suit;
 const modTxt=(C.gender==='female')?`, ${(C.outfitModesty||'conservative').toUpperCase()}`:'';
 log(`WARDROBE UPDATED: ${o.name} (${(C.outfitFit||'snug').toUpperCase()} fit${modTxt}).`,'ok');
 desk.k=null;desk();save();
}

function startJuggle(kind,title,rival){
 ensureV12();ensureV16();ensureV17();
 const oKey=C.outfit||'suit';
 const oFit=C.outfitFit||'snug';
 const oMod=(C.gender==='female')?(C.outfitModesty||'conservative'):'conservative';
 const o=OUTFITS[oKey]||OUTFITS.suit;
 ensureFitCustom();const isUnfit=((C.pl.fit??65)<50)||(C.pl.fitArrogance&&(C.outfitFit==='snug'));
 // Tradeoff for female character Conservative vs. Revealing
 ensureExpression();let startDip=50,startAssert=50,startApp=clamp(Math.round(getAttractiveness()*0.85+15));
 if(C.gender==='female'){
  if(oMod==='revealing'){
   startDip=62;startAssert=44;startApp=64;
   S.p=clamp(S.p-2);
   C.sc.heat=clamp(C.sc.heat+2);
   C.sc.cause='bold revealing wardrobe choice at a formal meeting';
  }else{
   startDip=48;startAssert=56;startApp=58;
   S.p=clamp(S.p+2);
  }
 }
 const startNote=isUnfit?(oFit==='snug'?o.snug:o.loose):'Your outfit sits comfortably and stays in place throughout the meeting.';
 C.juggle={
  kind,title:title||'HIGH-STAKES MEETING',rival:rival||'',
  turn:1,maxTurns:6,
  showCloth:isUnfit,
  outfit:oKey,
  outfitFit:oFit,
  outfitModesty:oMod,
  appearance:startApp,
  clothing:isUnfit?52:null,
  composure:60,
  assertiveness:startAssert,
  diplomacy:startDip,
  note:`${o.name} (${oFit.toUpperCase()}${C.gender==='female'?', '+oMod.toUpperCase():''}): ${startNote}`
 };
 C.scene=null;
 desk.k=null;desk();save();
}

function stepJuggle(act){
 const j=C.juggle;if(!j)return;
 const g=C.gender||'male';
 const o=OUTFITS[j.outfit||'suit']||OUTFITS.suit;
 const isSnug=(j.outfitFit||'snug')==='snug';
 if(act==='groom'){
  j.appearance=clamp(j.appearance+18);
  j.assertiveness=clamp(j.assertiveness-8);
  j.composure=clamp(j.composure+4);
  const label=g==='female'?'You touch up your makeup and smooth your look.':g==='nonbinary'?'You refresh your grooming and polish your presentation.':'You straighten your collar and check your polish.';
  j.note=label+' (Appearance +18, Assertiveness -8, Composure +4)';
 }else if(act==='adjust_cloth'&&j.showCloth){
  j.clothing=clamp((j.clothing??50)+22);
  j.composure=clamp(j.composure+6);
  j.assertiveness=clamp(j.assertiveness-6);
  const desc=isSnug?`You tug and shift your ${o.name.toLowerCase()} so the snug fabric stops pulling while you speak.`:`You straighten and tuck your ${o.name.toLowerCase()} so the loose fabric sits neater.`;
  j.note=desc+' (Clothing +22, Composure +6, Assertiveness -6)';
 }else if(act==='breathe'){
  j.composure=clamp(j.composure+20);
  j.assertiveness=clamp(j.assertiveness-6);
  j.diplomacy=clamp(j.diplomacy+5);
  j.note='You pause, take a steady breath, and sip water. (Composure +20, Assertiveness -6, Diplomacy +5)';
 }else if(act==='assert'){
  j.assertiveness=clamp(j.assertiveness+20);
  j.diplomacy=clamp(j.diplomacy-14);
  j.composure=clamp(j.composure-5);
  if(j.showCloth)j.clothing=clamp((j.clothing??50)-6);
  j.note='You lean forward and command the table.'+(j.showCloth?' Your posture shifts your clothing. (Assertiveness +20, Diplomacy -14, Clothing -6)':' (Assertiveness +20, Diplomacy -14, Composure -5)');
 }else if(act==='charm'){
  j.diplomacy=clamp(j.diplomacy+20);
  j.assertiveness=clamp(j.assertiveness-14);
  j.appearance=clamp(j.appearance+4);
  j.note='You soften your tone with dry humor and warmth. (Diplomacy +20, Assertiveness -14, Appearance +4)';
 }
 // Custom turn-by-turn narration for the former fitness coach reunion
 if(j.kind==='coach_return'){
  const linesSnug=[
   `${j.rival||'Your former coach'} glances at the ${o.name.toLowerCase()} pulling across your midsection and asks, "Still hitting the track, or just trusting the tailor?"`,
   `You shift in your chair and feel the snug fabric tighten at the waist—${j.rival||'they'} raise an eyebrow politely as the conversation moves on.`,
   `Under the conference lights, your expression stays composed while you keep one eye on how the ${o.name.toLowerCase()} sits and another on your polish.`,
   `"You always did like a fitted silhouette," ${j.rival||'your former coach'} notes with a wry smile, pausing for your reply.`,
   `As you reach for your briefing folder, the snug cut pulls slightly at the seams again—time to steady your tone and smooth things out before wrapping up.`
  ];
  const linesLoose=[
   `${j.rival||'Your former coach'} notices the relaxed drape of your ${o.name.toLowerCase()} and asks how your routine has been since you parted ways.`,
   `The looser sleeves shift as you gesture over the table; ${j.rival||'they'} listen intently, trying to read whether you're still conditioning.`,
   `You catch your reflection in the glass partition—making sure your grooming and posture keep you looking sharp in spite of the slouchy fit.`,
   `"Good to see you're staying comfortable," ${j.rival||'your former coach'} remarks dryly, watching how you carry yourself.`,
   `One last exchange before they head out—keep your tone balanced and your presentation tidy.`
  ];
  const linesFit=[
   `${j.rival||'Your former coach'} nods approvingly at your sharp posture in the ${o.name.toLowerCase()} as the catch-up rolls on.`,
   `You lean back comfortably while trading dry updates on the agency and the old training schedule.`
  ];
  const pool=j.showCloth?(isSnug?linesSnug:linesLoose):linesFit;
  const pickLine=pool[Math.min(pool.length-1,(j.turn-1)%pool.length)];
  j.note+=' | '+pickLine;
 }

 // Clothing ONLY shifts when unfit!
 if(j.showCloth)j.clothing=clamp((j.clothing??50)-(isSnug?9:7));
 j.composure=clamp(j.composure-4);
 j.appearance=clamp(j.appearance-3);

 // Consequences if tone goes too far or unfit clothing isn't kept in check
 if(j.assertiveness>85){j.diplomacy=clamp(j.diplomacy-8);j.note+=' Overbearing!';}
 if(j.diplomacy>85){j.assertiveness=clamp(j.assertiveness-8);j.note+=' Too yielding!';}
 if(j.appearance<25){C.sc.heat=clamp(C.sc.heat+4);C.sc.cause='unkempt appearance at a high-level meeting';j.note+=' People notice your appearance slipping!';}
 if(j.showCloth&&(j.clothing??50)<25){
  S.p=clamp(S.p-3);
  C.sc.heat=clamp(C.sc.heat+(isSnug?6:4));
  C.sc.cause=isSnug?`visibly awkward snug fit in ${o.name.toLowerCase()}`:`sloppy loose fit in ${o.name.toLowerCase()}`;
  j.note+=isSnug?' The snug fit clearly draws glances! (Public -3%, Scandal +6)':' The loose fit looks sloppy on camera! (Public -3%, Scandal +4)';
 }

 if(j.turn>=j.maxTurns){
  const stats=[j.appearance,j.composure,j.assertiveness,j.diplomacy];
  if(j.showCloth)stats.push(j.clothing??50);
  const avg=stats.reduce((a,b)=>a+b,0)/stats.length;
  const minVal=Math.min(...stats);
  const success=(avg>=52&&minVal>=25);
  if(j.kind==='coach_return'){
   if(success){C.rep=clampRep(C.rep+6);C.pl.wb=clamp(C.pl.wb+8);log(`AWKWARD REUNION HANDLED [${j.rival}]: You kept your outfit, grooming, and composure steady through the whole conversation. (Rep +6, Wellbeing +8%)`,'ok');}
   else{C.rep=clampRep(C.rep-4);C.pl.wb=clamp(C.pl.wb-5);C.sc.heat=clamp(C.sc.heat+4);C.sc.cause='embarrassing reunion with a former fitness coach';log(`REUNION SLIP [${j.rival}]: Trying to juggle tight clothing, makeup, and small talk all at once got noticed. (Rep -4, Scandal Heat +4)`,'bad');}
  }else if(j.kind==='tiebreak'){
   if(success){
    C.rank=9;syncRosterRank(C.rank);C.rep=clampRep(C.rep+12);
    log(`TIE-BREAK WON: You kept poise under pressure and secured Supreme Security Director over ${j.rival}.`,'ok');
   }else{
    C.rank=8;syncRosterRank(9);C.rep=clampRep(C.rep-4);
    log(`TIE-BREAK LOST: ${j.rival} edged you out for Supreme Security Director; you hold Chair (Rank 8).`,'bad');
   }
  }else if(success){
   C.rep=clampRep(C.rep+10);S.t=clamp(S.t+6);C.of.pr=(C.of.pr||0)+4;
   log(`MEETING MASTERED [${j.title}]: Balanced poise and command won the room. (Rep +10, Trust +6%, Prestige +4)`,'ok');
  }else{
   C.rep=clampRep(C.rep-6);S.t=clamp(S.t-4);C.sc.heat=clamp(C.sc.heat+6);C.sc.cause='losing composure during '+j.title.toLowerCase();
   log(`MEETING STRAINED [${j.title}]: Imbalanced tone or appearance drew scrutiny. (Rep -6, Trust -4%, Scandal Heat +6)`,'bad');
  }
  C.juggle=null;
 }else{
  j.turn++;
 }
 desk.k=null;desk();save();
}

function juggleHtml(){
 const j=C.juggle;if(!j)return'';
 const g=C.gender||'male';
 const gBtn=g==='female'?'TOUCH UP MAKEUP':g==='nonbinary'?'REFRESH GROOMING':'CHECK POLISH & TIE';
 const o=OUTFITS[j.outfit||'suit']||OUTFITS.suit;
 const modLabel=(g==='female')?`, ${(j.outfitModesty||'conservative').toUpperCase()}`:'';
 const B=(lbl,val)=>`<div class="jg-bar"><span>${lbl}<b>${val}%</b></span><i><b style="width:${val}%;background:${val<30?'var(--r)':val>85?'var(--a)':'var(--g)'}"></b></i></div>`;
 const clothBar=j.showCloth?B('CLOTHING / FIT',j.clothing??50):'';
 const clothBtn=j.showCloth?`<button onclick="stepJuggle('adjust_cloth')">ADJUST CLOTHING</button>`:'';
 return `<div class="jg-box"><h4>${j.title} // TURN ${j.turn}/${j.maxTurns}</h4><div class="mut"><b>${o.name} (${(j.outfitFit||'snug').toUpperCase()}${modLabel})</b> — ${j.note}</div><div class="jg-bars">${clothBar}${B('APPEARANCE',j.appearance)}${B('COMPOSURE',j.composure)}${B('ASSERTIVENESS',j.assertiveness)}${B('DIPLOMACY',j.diplomacy)}</div><div class="jg-opts">${clothBtn}<button onclick="stepJuggle('groom')">${gBtn}</button><button onclick="stepJuggle('breathe')">STEADY BREATH</button><button onclick="stepJuggle('assert')">PRESS ASSERTIVENESS</button><button onclick="stepJuggle('charm')">DIPLOMACY & WARMTH</button></div></div>`;
}

// ===== TACTICAL BATTLEFIELD GRID (● = your troops, X = enemies, ★ = YOU) =====
function startBattle(frontName){
 C.battle={
  front:frontName||'CENTRAL FRONT',
  size:7,
  you:{x:3,y:5},
  allies:[{x:2,y:4},{x:3,y:4},{x:4,y:4},{x:1,y:5}],
  enemies:[{x:1,y:1},{x:3,y:0},{x:5,y:1},{x:4,y:2}],
  selected:null,
  turn:1,
  captured:false,
  note:'Click ★ (YOU) or ● (ally) then click an adjacent square to move. Protect yourself or eliminate all X enemies!'
 };
 desk.k=null;desk();save();
}

function bfClick(x,y){
 const b=C.battle;if(!b||b.captured)return;
 const isYou=(b.you.x===x&&b.you.y===y);
 const allyIdx=b.allies.findIndex(a=>a.x===x&&a.y===y);
 if(!b.selected){
  if(isYou){b.selected={type:'you'};b.note='Selected ★ (YOU). Click an adjacent square to move.';}
  else if(allyIdx>=0){b.selected={type:'ally',idx:allyIdx};b.note='Selected ● troop. Click an adjacent square to move or attack X.';}
  desk.k=null;desk();return;
 }
 // Move selected unit if adjacent
 const unit=b.selected.type==='you'?b.you:b.allies[b.selected.idx];
 const dist=Math.abs(unit.x-x)+Math.abs(unit.y-y);
 if(dist===1){
  const eIdx=b.enemies.findIndex(e=>e.x===x&&e.y===y);
  const blockedAlly=b.allies.some(a=>a.x===x&&a.y===y)||(b.you.x===x&&b.you.y===y);
  if(eIdx>=0){
   b.enemies.splice(eIdx,1);
   b.note='Enemy X neutralized!';
  }else if(!blockedAlly){
   unit.x=x;unit.y=y;
   b.note='Moved unit.';
  }
  b.selected=null;
  // Check victory
  if(b.enemies.length===0){
   C.theaterLog=C.theaterLog||[];
   C.theaterLog.unshift(`VICTORY in ${b.front}: All enemy units cleared.`);
   C.rep=clampRep(C.rep+16);S.m=clamp(S.m+8);S.p=clamp(S.p+6);
   log(`BATTLEFIELD VICTORY [${b.front}]: You commanded the front and cleared every X! (Rep +16, Readiness +8%, Public +6%)`,'ok');
   C.battle=null;desk.k=null;desk();save();return;
  }
  // Enemy turn: step closer to YOU or nearest ally
  b.enemies.forEach(en=>{
   const dx=Math.sign(b.you.x-en.x),dy=Math.sign(b.you.y-en.y);
   const nx=en.x+(Math.abs(b.you.x-en.x)>=Math.abs(b.you.y-en.y)?dx:0);
   const ny=en.y+(Math.abs(b.you.x-en.x)<Math.abs(b.you.y-en.y)?dy:0);
   const hitAlly=b.allies.findIndex(a=>a.x===nx&&a.y===ny);
   if(hitAlly>=0){
    b.allies.splice(hitAlly,1);
    b.note='An allied ● troop took the hit protecting you!';
   }else if(!b.enemies.some(o=>o!==en&&o.x===nx&&o.y===ny)){
    en.x=nx;en.y=ny;
   }
   if(en.x===b.you.x&&en.y===b.you.y){
    b.captured=true;
    b.note='CAPTURED! Opposing forces overran your position. Negotiate your release or order an extraction!';
   }
  });
  b.turn++;
 }else{
  b.selected=null;
  b.note='Pick an adjacent square (1 tile up/down/left/right).';
 }
 desk.k=null;desk();save();
}

function bfNegotiate(choice){
 const b=C.battle;if(!b)return;
 if(choice==='pay'){
  if(C.bud>=25)C.bud-=25;
  C.rep=clampRep(C.rep-6);S.t=clamp(S.t+4);
  log(`CAPTIVITY NEGOTIATION [${b.front}]: Paid -$25M ransom/concessions for your safe return.`,'bad');
 }else if(choice==='bluff'){
  C.rep=clampRep(C.rep+4);S.r=clamp(S.r+6);
  log(`CAPTIVITY NEGOTIATION [${b.front}]: You bluffed that retaliation was already airborne and secured release.`,'ok');
 }else{
  C.rank=Math.max(0,C.rank-1);C.rep=clampRep(C.rep-10);syncRosterRank(C.rank+1);
  log(`CAPTIVITY FALLOUT [${b.front}]: Extracted in disgrace after losing the front.`,'bad');
 }
 C.theaterLog=C.theaterLog||[];
 C.theaterLog.unshift(`DEFEAT / CAPTURE in ${b.front}.`);
 C.battle=null;desk.k=null;desk();save();
}

function battleHtml(){
 const b=C.battle;if(!b)return'';
 if(b.captured){
  return `<div class="bf-box"><h4>★ CAPTURED IN ${b.front}</h4><div class="mut">${b.note}</div><div class="sopts"><button onclick="bfNegotiate('pay')">NEGOTIATE RELEASE (-$25M)</button><button onclick="bfNegotiate('bluff')">BLUFF RETALIATION</button><button onclick="bfNegotiate('concede')">ACCEPT EXTRACTION & DEMOTION</button></div></div>`;
 }
 let grid='';
 for(let y=0;y<b.size;y++){
  for(let x=0;x<b.size;x++){
   let ch='·',cls='bf-cell';
   if(b.you.x===x&&b.you.y===y){ch='★';cls+=' you';}
   else if(b.allies.some(a=>a.x===x&&a.y===y)){ch='●';cls+=' ally';}
   else if(b.enemies.some(e=>e.x===x&&e.y===y)){ch='X';cls+=' enemy';}
   if(b.selected){
    const u=b.selected.type==='you'?b.you:b.allies[b.selected.idx];
    if(u&&u.x===x&&u.y===y)cls+=' sel';
   }
   grid+=`<button class="${cls}" onclick="bfClick(${x},${y})">${ch}</button>`;
  }
 }
 return `<div class="bf-box"><h4>TACTICAL FRONT: ${b.front} // TURN ${b.turn}</h4><div class="bf-legend">★ = YOU · ● = Your Troops (${b.allies.length}) · X = Enemies (${b.enemies.length})</div><div class="mut">${b.note}</div><div class="bf-grid">${grid}</div></div>`;
}

const CAMPUS_TYPES={
 hq:{label:'HQ',name:'Command Hall',cost:15,cls:'hq',effect:'Command & coordination hub'},
 office:{label:'OFF',name:'Annex Office',cost:15,cls:'office',effect:'Analyst & desk workspace'},
 dining:{label:'DIN',name:'Dining Hall',cost:18,cls:'dining',effect:'Boosts morale & wellbeing'},
 park:{label:'PRK',name:'Campus Park',cost:12,cls:'park',effect:'Green space & calm atmosphere'},
 courtyard:{label:'CRT',name:'Courtyard',cost:14,cls:'park',effect:'Open plaza & briefing walk'},
 memorial:{label:'MEM',name:'Memorial',cost:22,cls:'memorial',effect:'Honors service & public prestige'},
 statue:{label:'ST',name:'Statue',cost:20,cls:'memorial',effect:'Sculptural landmark & prestige'},
 water:{label:'WTR',name:'Reflecting Pool',cost:16,cls:'water',effect:'Waterfront & quiet grounds'}
};

function ensureCampus(){
 ensureV12();ensureV16();
 C.groundsTech=C.groundsTech??1;
 if(!C.campus||!Array.isArray(C.campus.tiles)){
  const deptTitle=C.customDept?(C.customDept+' Headquarters'):'Main Command Building';
  const tiles=[];
  for(let y=0;y<5;y++){
   for(let x=0;x<5;x++){
    if(x===2&&y===2){
     tiles.push({x,y,type:'hq',name:deptTitle,lv:1});
    }else{
     tiles.push({x,y,type:'empty',name:'Open Lot',lv:0});
    }
   }
  }
  C.campus={cols:5,rows:5,tiles,selected:'2,2',meetSpot:deptTitle};
 }
}

function selectCampusTile(key){
 ensureCampus();
 C.campus.selected=key;
 const [x,y]=key.split(',').map(Number);
 const t=C.campus.tiles.find(z=>z.x===x&&z.y===y);
 if(t&&t.type!=='empty'){
  C.campus.meetSpot=t.name;
 }
 desk.k=null;desk();save();
}

function buildCampusTile(typeKey){
 ensureCampus();
 if(C.rank<9){log('Only the Supreme Security Director (Rank 9) can construct or overhaul campus buildings and grounds.','bad');return}
 const def=CAMPUS_TYPES[typeKey];if(!def)return;
 const techLv=C.groundsTech||1;
 const cost=Math.max(5,def.cost-(techLv-1)*2);
 if(C.bud<cost){log(`Need $${cost}M to build ${def.name}.`,'bad');return}
 const [x,y]=(C.campus.selected||'2,2').split(',').map(Number);
 const t=C.campus.tiles.find(z=>z.x===x&&z.y===y);if(!t)return;
 const raw=prompt(`Name this ${def.name}:`,def.name);
 if(raw===null)return;
 const cleanName=(raw.trim()||def.name).replace(/[<>]/g,'').slice(0,32);
 C.bud-=cost;
 t.type=typeKey;
 t.name=cleanName;
 t.lv=Math.max(1,t.lv||1);
 C.campus.meetSpot=cleanName;
 C.decrees=C.decrees||[];
 C.decrees.push(`${cleanName} (${def.name})`);
 if(typeKey==='memorial'||typeKey==='statue'){C.of.pr=(C.of.pr||0)+4;S.p=clamp(S.p+3);}
 if(typeKey==='dining'||typeKey==='park'||typeKey==='water'){C.pl.wb=clamp(C.pl.wb+4);}
 log(`CAMPUS BUILT: Constructed "${cleanName}" (${def.name}) at (${x+1},${y+1}) for $${cost}M.`,'ok');
 desk.k=null;desk();save();
}

function renameSelectedCampusTile(){
 ensureCampus();
 if(C.rank<9){log('Only the Supreme Security Director (Rank 9) can directly rename campus structures. Higher ranks can submit a proposal below.','bad');return}
 const [x,y]=(C.campus.selected||'2,2').split(',').map(Number);
 const t=C.campus.tiles.find(z=>z.x===x&&z.y===y);if(!t)return;
 const raw=prompt('Enter new name for this structure/ground:',t.name);
 if(raw===null)return;
 const cleanName=(raw.trim()||t.name).replace(/[<>]/g,'').slice(0,32);
 const oldName=t.name;
 t.name=cleanName;
 if(C.campus.meetSpot===oldName)C.campus.meetSpot=cleanName;
 log(`RENAMED ON CAMPUS: "${oldName}" is now "${cleanName}".`,'ok');
 desk.k=null;desk();save();
}

function upgradeSelectedTile(){
 ensureCampus();
 if(C.rank<9){log('Only the Supreme Security Director (Rank 9) can upgrade campus facilities.','bad');return}
 const [x,y]=(C.campus.selected||'2,2').split(',').map(Number);
 const t=C.campus.tiles.find(z=>z.x===x&&z.y===y);
 if(!t||t.type==='empty'){log('Select a built structure or ground tile first.','bad');return}
 const cost=12*(t.lv||1);
 if(C.bud<cost){log(`Need $${cost}M to upgrade ${t.name}.`,'bad');return}
 C.bud-=cost;
 t.lv=(t.lv||1)+1;
 C.of.pr=(C.of.pr||0)+3;
 log(`FACILITY UPGRADED: "${t.name}" reached Level ${t.lv} (-$${cost}M, Prestige +3).`,'ok');
 desk.k=null;desk();save();
}

function upgradeGroundsTech(){
 ensureCampus();
 if(C.rank<9){log('Only the Supreme Security Director (Rank 9) can upgrade Buildings & Grounds technology.','bad');return}
 const lv=C.groundsTech||1;
 const cost=20*lv;
 if(C.bud<cost){log(`Need $${cost}M to upgrade Buildings & Grounds Tech to L${lv+1}.`,'bad');return}
 C.bud-=cost;
 C.groundsTech=lv+1;
 S.m=clamp(S.m+3);
 C.of.pr=(C.of.pr||0)+3;
 log(`BUILDINGS & GROUNDS TECH UPGRADED to Level ${C.groundsTech}: Lower build costs, stronger facilities, Readiness +3%.`,'ok');
 desk.k=null;desk();save();
}

function overhaulCampus(){
 ensureCampus();
 if(C.rank<9){log('Only the Supreme Security Director (Rank 9) can overhaul the entire campus layout.','bad');return}
 if(C.bud<40){log('Need $40M for a full campus overhaul.','bad');return}
 C.bud-=40;
 const mainName=C.customDept?(C.customDept+' Command'):'Central Command';
 C.campus.tiles.forEach(t=>{
  if(t.x===2&&t.y===2){t.type='hq';t.name=mainName;t.lv=Math.max(1,t.lv||1);}
  else if((t.x===1||t.x===3)&&t.y===2){t.type='park';t.name='Quad Lawn';t.lv=1;}
  else if(t.x===2&&t.y===1){t.type='dining';t.name='Executive Mess';t.lv=1;}
  else if(t.x===2&&t.y===3){t.type='memorial';t.name='Service Memorial';t.lv=1;}
  else{t.type='empty';t.name='Open Lot';t.lv=0;}
 });
 C.campus.meetSpot=mainName;
 log('CAMPUS OVERHAULED: Rebuilt the campus grounds around a central quad, mess hall, and memorial (-$40M).','ok');
 desk.k=null;desk();save();
}

function proposeCampusChange(){
 ensureCampus();
 if(C.rank<5){log('Requires Rank 5+ to submit campus naming/layout proposals.','bad');return}
 const [x,y]=(C.campus.selected||'2,2').split(',').map(Number);
 const t=C.campus.tiles.find(z=>z.x===x&&z.y===y);if(!t)return;
 const raw=prompt(`Propose a new name for tile (${x+1},${y+1}) [${t.name}]:`,t.name);
 if(raw===null)return;
 const proposed=(raw.trim()||t.name).replace(/[<>]/g,'').slice(0,32);
 pend.push(ev('prop','CAMPUS PROPOSAL: RENAME TO '+proposed.toUpperCase(),`Senior proposal to rename tile (${x+1},${y+1}) from "${t.name}" to "${proposed}".`,'Senior staff and officers can propose campus naming changes for approval.',[['APPROVE NAME CHANGE','Adopt the new name on the campus map.',0,0,0,0],['REJECT PROPOSAL','Keep the current name.',0,0,0,0]],[2,-1],'rev'));
 log(`PROPOSAL SUBMITTED: Rename (${x+1},${y+1}) to "${proposed}"—check your Inbox to finalize.`,'ok');
 desk.k=null;desk();save();
}

function setMeetLocation(loc){
 ensureCampus();
 C.campus.meetSpot=loc;
 log(`MEETING VENUE SET: Meetings with officials will use "${loc}".`,'ok');
 desk.k=null;desk();save();
}

function campusHtml(){
 ensureCampus();
 const selKey=C.campus.selected||'2,2';
 const [sx,sy]=selKey.split(',').map(Number);
 const selTile=C.campus.tiles.find(z=>z.x===sx&&z.y===sy)||C.campus.tiles[12];
 const builtPlaces=C.campus.tiles.filter(z=>z.type!=='empty');
 const isSupreme=(C.rank>=9);
 const techLv=C.groundsTech||1;
 const techCost=20*techLv;

 let grid='';
 C.campus.tiles.forEach(t=>{
  const k=`${t.x},${t.y}`;
  const isSel=(k===selKey);
  const def=CAMPUS_TYPES[t.type];
  const tag=def?def.label:'LOT';
  const cls=`cmp-tile ${def?def.cls:''} ${isSel?'sel':''}`;
  grid+=`<button class="${cls}" title="${t.name} (${def?def.name:'Open Lot'}${t.lv?' L'+t.lv:''})" onclick="selectCampusTile('${k}')"><span>${tag}</span><small>${t.lv>0?'L'+t.lv:'·'}</small></button>`;
 });

 const placeOpts=builtPlaces.map(p=>`<button onclick="setMeetLocation('${p.name.replace(/'/g,"\'")}')">${p.name}</button>`).join('');
 const buildBtns=isSupreme?Object.entries(CAMPUS_TYPES).map(([tk,d])=>{
  const cCost=Math.max(5,d.cost-(techLv-1)*2);
  return `<button onclick="buildCampusTile('${tk}')">${d.name.toUpperCase()} $${cCost}M</button>`;
 }).join(''):'';

 const supControls=isSupreme
  ?`<div class="ib" style="border:0;padding:4px 0"><b>Supreme Build & Grounds Controls</b><button onclick="renameSelectedCampusTile()">RENAME SELECTED</button><button onclick="upgradeSelectedTile()">UPGRADE TILE ($${12*(selTile.lv||1)}M)</button><button onclick="upgradeGroundsTech()">GROUNDS TECH L${techLv+1} ($${techCost}M)</button><button onclick="overhaulCampus()">FULL OVERHAUL ($40M)</button></div><div class="ib" style="border:0;padding:4px 0"><b>Place Structure</b>${buildBtns}</div>`
  :`<p class="mut" style="margin:4px 0">Viewing shared division campus (B&amp;G Tech L${techLv}). Only the Supreme Security Director can build, upgrade, or overhaul structures; ${C.rank>=5?'you can submit a naming proposal below.':'Rank 5+ unlocks naming proposals.'}</p>${C.rank>=5?`<button onclick="proposeCampusChange()">PROPOSE NAME CHANGE</button>`:''}`;

 return `<div class="cmp-box"><h4>DIVISION CAMPUS MAP &amp; GROUNDS (SHARED SERVER VIEW · B&amp;G TECH L${techLv})</h4><div class="mut">Selected (${sx+1},${sy+1}): <b>${selTile.name}</b> (${CAMPUS_TYPES[selTile.type]?CAMPUS_TYPES[selTile.type].name:'Open Lot'}${selTile.lv>0?' · Level '+selTile.lv:''}) · Active Meeting Venue: <b>${C.campus.meetSpot||selTile.name}</b></div><div class="cmp-grid">${grid}</div><div class="ib" style="border:0;padding:4px 0"><b>Meet Officials At</b>${placeOpts}</div>${supControls}</div>`;
}

function assignTheater(fid){
 ensureV17();
 C.theater=fid;
 log('ASSIGNED TO THEATER: '+fid.replace('_',' '),'ok');
 desk.k=null;desk();save();
}
function triggerStarfallClimax(){
 ensureV17();
 C.sfClimax=1;
 startJuggle('summit','OBSERVATORY FLASH // DEEP-SPACE TELEMETRY','Science & Watch Desk');
}
function stepWarGame(mode){
 ensureV17();
 if(!C.wargame)return;
 const wg=C.wargame;
 wg.playerScore+=10;
 wg.log.push(`Executed ${mode.toUpperCase()} order.`);
 if(wg.round>=wg.maxRounds){C.wargame=null;log('THEATER ENGAGEMENT COMPLETE.','ok');}
 else{wg.round++;}
 desk.k=null;desk();save();
}

function endCareer(k){
 if(!C)return;
 C.hist=C.hist||[];
 C.hist.push([MON[C.m-1].slice(0,3),'Career review: '+k]);
 save();
}
function hallHtml(){
 if(!C)return'';
 return `<div class="recap"><b>CAREER SUMMARY</b> — ${me()} (${RANKS[C.rank].t}) · Reputation ${C.rep}/500 · Prestige ${C.of?C.of.pr:0}.</div>`;
}

if($('again'))$('again').onclick=()=>{$('end').classList.add('hidden');$('boot').classList.remove('hidden');};

// ===== v36: Optional Fitness Coach & Expanded Fitness Customizability =====
function ensureFitCustom(){
 if(!C||!C.pl)return;
 C.pl.fitCoach=C.pl.fitCoach??null;
 C.pl.formerCoach=C.pl.formerCoach??null;
 C.pl.fitArrogance=C.pl.fitArrogance??0;
}
function hireFitCoach(){
 ensureFitCustom();
 if(C.pl.fitCoach){log('You already have a fitness coach on retainer.');return}
 if(C.bud<12){log('Need $12M to hire a private fitness coach.');return}
 C.bud-=12;
 const names=['Coach D. Mercer','Coach R. Alvarez','Coach T. Holloway','Coach K. Sato'];
 const cn=C.pl.formerCoach?C.pl.formerCoach.name:pick(names);
 C.pl.fitCoach={name:cn,months:0};
 C.pl.formerCoach=null;
 C.pl.fit=clamp((C.pl.fit??65)+10);
 log(`FITNESS COACH HIRED: ${cn} is now on retainer. Routine conditioning is automated each month. (Fitness +10%)`,'ok');
 desk.k=null;desk();save();
}
function fireFitCoach(){
 ensureFitCustom();
 if(!C.pl.fitCoach)return;
 const cn=C.pl.fitCoach.name;
 C.pl.formerCoach={name:cn,leftAt:C.y*12+C.m,fitAtExit:C.pl.fit??65};
 C.pl.fitCoach=null;
 log(`FITNESS COACH DISMISSED: You let ${cn} go. Your fitness will now drift more easily if neglected.`,'bad');
 desk.k=null;desk();save();
}
function toggleFitArrogance(){
 ensureFitCustom();
 C.pl.fitArrogance=C.pl.fitArrogance?0:1;
 log(C.pl.fitArrogance?'ATTITUDE SET: Unbothered / Arrogant — you insist on wearing your favorite tight-fitting looks even if your fitness slips.':'ATTITUDE SET: Pragmatic — you keep things understated and functional.','ok');
 desk.k=null;desk();save();
}
function triggerCoachReturn(){
 ensureFitCustom();
 const fc=C.pl.formerCoach;
 if(!fc)return;
 const name=fc.name;
 C.pl.formerCoach=null;
 startJuggle('coach_return',`UNEXPECTED VISIT // ${name.toUpperCase()}`,name);
 log(`FORMER COACH RETURNS: ${name} drops by the office unexpectedly for a catch-up. Keep your composure, clothing, and presentation together!`,'bad');
}

// ===== v38: BitLife-Inspired Personal Expression, Attractiveness & Adaptive Polish =====
const EYE_COLORS=['Slate Gray','Hazel','Amber','Steel Blue','Emerald','Dark Brown'];
const HAIR_COLORS=['Jet Black','Chestnut','Ash Blonde','Silver-Templed','Auburn','Warm Brunette'];
function ensureExpression(){
 if(!C||!C.pl)return;
 C.pl.eyeColor=C.pl.eyeColor||'Slate Gray';
 C.pl.hairColor=C.pl.hairColor||'Dark Brown';
 C.pl.polishTier=C.pl.polishTier||'subtle';
}

// ===== v41: Expanded 7-Tier Beauty Management (0% Fitness -> 100% Attractiveness at Severe Budget & Scandal Cost) =====
const LUXURY_TIERS={
 female:[
  {id:'none',lbl:'No Makeup',cost:0,attr:0,pub:0,heat:0},
  {id:'subtle',lbl:'Light Makeup',cost:3,attr:10,pub:2,heat:0},
  {id:'glam',lbl:'Full Makeup & Styling',cost:7,attr:22,pub:1,heat:0},
  {id:'couture_glam',lbl:'Couture & Atelier Glam',cost:15,attr:38,pub:1,heat:2},
  {id:'corset_contour',lbl:'Sculpting Corsetry & Chin Contour',cost:28,attr:56,pub:0,heat:8},
  {id:'lighting_crew',lbl:'Emergency Lighting & Tailoring Crew',cost:42,attr:75,pub:0,heat:15},
  {id:'image_retinue',lbl:'Classified Image-Control Retinue',cost:60,attr:95,pub:0,heat:24}
 ],
 male:[
  {id:'none',lbl:'No Grooming',cost:0,attr:0,pub:0,heat:0},
  {id:'trim',lbl:'Sharp Trim & Cologne',cost:3,attr:10,pub:2,heat:0},
  {id:'dapper',lbl:'Tailored Polish & Shave',cost:7,attr:22,pub:1,heat:0},
  {id:'bespoke_lux',lbl:'Bespoke Savile & Spa',cost:15,attr:38,pub:1,heat:2},
  {id:'waistcoat_contour',lbl:'Structured Waistcoat & Jawline Contour',cost:28,attr:56,pub:0,heat:8},
  {id:'lighting_crew',lbl:'Emergency Lighting & Tailoring Crew',cost:42,attr:75,pub:0,heat:15},
  {id:'image_retinue',lbl:'Classified Image-Control Retinue',cost:60,attr:95,pub:0,heat:24}
 ],
 nonbinary:[
  {id:'none',lbl:'Natural Look',cost:0,attr:0,pub:0,heat:0},
  {id:'curated',lbl:'Curated Styling',cost:3,attr:10,pub:2,heat:0},
  {id:'editorial',lbl:'Editorial Look & Polish',cost:7,attr:22,pub:1,heat:0},
  {id:'avant_lux',lbl:'Avant-Garde Luxury Polish',cost:15,attr:38,pub:1,heat:2},
  {id:'arch_drape',lbl:'Architectural Draping & Chin Contour',cost:28,attr:56,pub:0,heat:8},
  {id:'lighting_crew',lbl:'Emergency Lighting & Tailoring Crew',cost:42,attr:75,pub:0,heat:15},
  {id:'image_retinue',lbl:'Classified Image-Control Retinue',cost:60,attr:95,pub:0,heat:24}
 ]
};

function ensureDatingV39(){
 if(!C||!C.pl)return;
 C.pl.flings=C.pl.flings||[];
 C.pl.cheatedCount=C.pl.cheatedCount||0;
 C.pl.caughtCheating=C.pl.caughtCheating||0;
 C.pl.fitExposed=C.pl.fitExposed||false;
}

function getAttractiveness(){
 ensureExpression();
 ensureDatingV39();
 const P=C.pl;
 const fit=P.fit??65;
 const wb=P.wb??60;
 const g=C.gender||'male';
 const tiers=LUXURY_TIERS[g]||LUXURY_TIERS.nonbinary;
 const pt=tiers.find(t=>t.id===P.polishTier)||tiers[0];
 const modAdj=(g==='female')?((C.outfitModesty||'conservative')==='revealing'?8:2):3;
 const raw=fit*0.48 + wb*0.22 + pt.attr + modAdj;
 return clamp(raw);
}

function setPolishTier(tierId){
 ensureExpression();
 ensureDatingV39();
 const g=C.gender||'male';
 const tiers=LUXURY_TIERS[g]||LUXURY_TIERS.nonbinary;
 const chosen=tiers.find(t=>t.id===tierId);if(!chosen)return;
 if(chosen.cost>0){
  if(C.bud<chosen.cost){log(`Need $${chosen.cost}M from the department budget for ${chosen.lbl}.`,'bad');return}
  C.bud-=chosen.cost;
 }
 C.pl.polishTier=chosen.id;
 if(chosen.pub)S.p=clamp(S.p+chosen.pub);
 if(chosen.heat>0){
  C.sc.heat=clamp(C.sc.heat+chosen.heat);
  C.sc.cause=`sinking $${chosen.cost}M in department funds into ${chosen.lbl.toLowerCase()} to conceal unfitness`;
 }
 const fit=C.pl.fit??65;
 const attr=getAttractiveness();
 const heatNote=chosen.heat>0?` (Scandal Heat +${chosen.heat})`:'';
 const compNote=(fit<20&&chosen.heat>=8)?` Even at ${fit}% fitness, desperate midriff/chin concealment keeps your attractiveness at ${attr}%.`:(fit<45&&chosen.cost>=15)?` Heavy luxury spending holds attractiveness at ${attr}% despite ${fit}% fitness.`:'';
 log(`BEAUTY MANAGEMENT: Activated ${chosen.lbl}${chosen.cost>0?' (-$'+chosen.cost+'M)':''}${heatNote}.${compNote}`,chosen.heat>=8?'bad':'ok');
 desk.k=null;desk();save();
}

function cheatWithContact(i){
 ensureDatingV39();
 const P=C.pl;
 if(P.ft<1){log('You have no free time this month.');return}
 const c=P.col[i];if(!c)return;
 if(P.pn===c.n){log('You are already officially with '+c.n+'.');return}
 P.ft--;
 P.cheatedCount++;
 if(!P.flings.includes(c.n))P.flings.push(c.n);
 c.b=Math.min(100,c.b+12);
 P.wb=clamp(P.wb+5);
 log(`SECRET RENDEZVOUS: You meet ${c.n} (${AG[c.a]}) on the side. Thrilling—and risky if ${P.pn||'your partner'} finds out.`,'bad');

 if(P.pn){
  const risk=0.28+(P.cheatedCount*0.08)+(C.sc.heat/250);
  if(R()<risk){
   P.caughtCheating++;
   C.sc.heat=clamp(C.sc.heat+16);
   C.sc.cause='cheating in a relationship with '+c.n;
   const hurtBond=Math.max(10,P.pb-45);
   P.pb=hurtBond;
   P.wb=clamp(P.wb-16);
   C.rep=clampRep(C.rep-6);
   if(hurtBond<=15||R()<0.45){
    const ex=P.pn;
    P.pn=null;P.eng=false;P.mar=false;P.pm=0;
    log(`CAUGHT CHEATING: ${ex} discovers your secret fling with ${c.n} and dumps you on the spot! (Scandal Heat +16, Rep -6)`,'bad');
   }else{
    log(`CAUGHT CHEATING: ${P.pn} finds out about ${c.n}! A fierce fallout erupts—bond drops to ${P.pb}, Wellbeing -16%, Scandal Heat +16.`,'bad');
   }
  }
 }
 desk.k=null;desk();save();
}

function checkFitnessDiscoveryInDating(){
 ensureDatingV39();
 const P=C.pl;
 if(!P.pn)return;
 const fit=P.fit??65;
 const attr=getAttractiveness();
 // If player is out of shape (<45) but masking with high attractiveness (>=65), partner might discover the truth!
 if(fit<45&&attr>=65){
  const discChance=0.14+(P.hid?0.08:0);
  if(R()<discChance){
   P.fitExposed=true;
   const ex=P.pn;
   P.pn=null;P.eng=false;P.mar=false;P.pm=0;
   P.wb=clamp(P.wb-14);
   C.rep=clampRep(C.rep-4);
   log(`UNFITNESS EXPOSED: ${ex} realizes your polished look is covering up poor fitness (${fit}%) and dumps you for misleading them! (Wellbeing -14%, Rep -4)`,'bad');
  }
 }
}

function nepoRegainPost(){
 if(!C||!C.nepo){log('Requires nepotism clearance to force reinstatement through family pull.','bad');return}
 if(C.rank>=9){log('You already hold the Supreme Security Director post.');return}
 if(C.bud<25){log('Need $25M to mobilize family & political backing for reinstatement.','bad');return}
 C.bud-=25;
 const oldRank=C.rank;
 C.rank=9;
 C.rep=Math.max(C.rep,450);
 C.sc.heat=clamp(C.sc.heat+38);
 C.sc.cause='using nepotism & political leverage to force reinstatement as Supreme Security Director';
 C.hist.push([MON[C.m-1].slice(0,3),'Reinstated via nepotism (severe scandal)']);
 syncRosterRank(oldRank);
 pend.push(scanEv());
 log(`NEPOTISM REINSTATEMENT: Family connections force your return to Supreme Security Director (-$25M), triggering SEVERE scandal exposure (+38 heat) and an immediate inquiry!`,'bad');
 desk.k=null;desk();save();
}

// ===== v41: Lower-Level Junior Analyst Actions (Ranks 0-2) =====
function juniorAct(kind){
 if(!C||C.rank>=3)return;
 if(kind==='intercept'){
  C.rep=clampRep(C.rep+4);C.sci++;C.pl.wb=clamp(C.pl.wb-2);
  log('FIELD DESK: Parsed raw telemetry intercepts. Reputation +4, STARFALL science progress +1. (Wellbeing -2%)','ok');
 }else if(kind==='canteen'){
  const ag=Math.floor(R()*5);
  L[ag]=clamp(L[ag]+4);C.tb=['OVERHEARD IN THE CANTEEN',LORE[C.ln%LORE.length]];C.ln++;C.lore=C.ln;
  log(`CANTEEN NETWORKING: Chatted with a ${AG[ag]} analyst over coffee. Standing +4 and picked up a rumor.`,'ok');
 }else if(kind==='overtime'){
  C.bud+=8;C.pl.wb=clamp(C.pl.wb-5);C.rep=clampRep(C.rep+2);
  log('OVERTIME SHIFT: Filed late-night budget justification memos. Department Budget +$8M, Reputation +2. (Wellbeing -5%)','ok');
 }
 desk.k=null;desk();save();
}

/* STARFALL saves: versioned localStorage, migration, export and import. Globals (C,S,L...) live in starfall.js. */
const SAVE_V=3;
function migrate(d){d.v=d.v||1;const c=d.C;if(!c||!d.S||!d.L)throw new Error('bad save');
 if(d.v<2){c.rank=c.rank??Math.max(0,RANKS.filter(r=>r.f<=c.y).length-1);c.rep=c.rep??50;c.w=c.w||{us:60,su:55,eco:35,mil:40};c.fl=c.fl||{};c.sci=c.sci||0;c.hist=c.hist||[];c.rev=c.rev||[];c.ld=c.ld||'';c.cyc=c.cyc||0;c.read=c.read||0;c.seen=c.seen||[];c.tb=c.tb||['WIRE SUMMARY','Welcome back.'];c.pl=c.pl||newPl();d.v=2}
 if(d.v<3){c.of=c.of||{st:[],sub:[],pr:0,init:0};c.sc=c.sc||{heat:0,cause:''};c.pl.eng=c.pl.eng||false;c.pl.kids=c.pl.kids||0;c.pl.fit=c.pl.fit??65;c.pl.fitHide=c.pl.fitHide||0;c.nepo=c.nepo||false;c.awards=c.awards||[];c.fronts=c.fronts||newFronts();c.officials=c.officials||newOfficials();c.protege=c.protege||null;c.bldgLv=c.bldgLv||0;c.decrees=c.decrees||[];c.scene=c.scene||null;c.warheads=c.warheads||0;c.customDept=c.customDept||'';c.sharedDir=c.sharedDir||[];c.worldFeed=c.worldFeed||newWorldFeed();c.summits=c.summits||0;c.twistCd=c.twistCd||0;c.serverId=c.serverId||'';c.theater=c.theater||'';c.sfClimax=c.sfClimax||0;c.wargame=c.wargame||null;c.ln=c.ln||0;c.lore=c.lore||0;c.pres=c.pres||'';d.v=3}
 return d}
function save(){if(!C)return;lastSave=Date.now();try{localStorage.setItem('sf_save',JSON.stringify({v:SAVE_V,C,S,L,obeyed,defied,used,pend,FEED,last:Date.now()}))}catch(e){}}
function resume(){let d;try{d=migrate(JSON.parse(localStorage.getItem('sf_save')))}catch(e){alert('The saved career could not be read.');return}
 ({C,S,L,obeyed,defied,used,pend,FEED}=d);while((SCH.cyc||0)<(C.cyc||0))addCycle();launch();
 const n=Math.min(12,Math.floor((Date.now()-d.last)/(MS*1000)));if(n>0){const y=C.y,m=C.m;for(let i=0;i<n&&!pend.some(major);i++)month();log(`While you were away: ${MON[m-1]} ${y} to ${MON[C.m-1]} ${C.y}.`)}save()}
function exportSave(){if(C)save();const raw=localStorage.getItem('sf_save');if(!raw){alert('There is no active career to export.');return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download='starfall_career_'+(JSON.parse(raw).C.name||'director').replace(/\W+/g,'_')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function importSave(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const d=migrate(JSON.parse(r.result));localStorage.setItem('sf_save',JSON.stringify(d));resume()}catch(e){alert('That file is not a valid STARFALL career backup.')}};r.readAsText(f)}

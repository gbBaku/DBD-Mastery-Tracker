(() => {
'use strict';
const MODES={TRACKER_SURVIVOR:'tracker-survivor',TRACKER_KILLER:'tracker-killer',PERK_SURVIVOR:'perk-survivor',PERK_KILLER:'perk-killer',PERK_SINGLE:'perk-single',UNRESTRICTED_KILLER:'unrestricted-killer'};
const MODE_INFO={
 [MODES.TRACKER_SURVIVOR]:['Survivor Unrestricted','Bring any build and score points for team escapes.'],
 [MODES.TRACKER_KILLER]:['Single Killer Unrestricted','Play one Killer of your choice. Bring any build and score points for kills.'],
 [MODES.PERK_SURVIVOR]:['Survivor All-Perk','Draft perks and an item each match. Cover the entire Survivor perk pool in four-perk builds.'],
 [MODES.PERK_KILLER]:['Killer All-Perk','One match per Killer. Draft your Killer, add-ons and perks, and cover the entire Killer perk pool.'],
 [MODES.PERK_SINGLE]:['Single Killer All-Perk','Pick one Killer for the run. Draft builds to cover every Killer perk, with random add-ons each match.'],
 [MODES.UNRESTRICTED_KILLER]:['Killer Unrestricted','One match per Killer. Draft the Killer each match and bring any build.']
};
const ROLE_MODES = {
 survivor: [MODES.TRACKER_SURVIVOR, MODES.PERK_SURVIVOR],
 killer: [MODES.UNRESTRICTED_KILLER, MODES.PERK_KILLER, MODES.TRACKER_KILLER, MODES.PERK_SINGLE]
};
const ACTIVE_ROLES_KEY = 'dbdTrackerActiveRoles';
const TRACKER_WINDOW=25,TRACKER_MAX=TRACKER_WINDOW*4;
const TROPHY_TIERS=[['God Gamer',100],['Iridescent+',95],['Iridescent',90],['Gold+',85],['Gold',80],['Silver+',75],['Silver',70],['Bronze+',65],['Bronze',60],['Ash+',55],['Ash',50]];
const MAPS=[
 ['The MacMillan Estate',['Coal Tower','Groaning Storehouse','Ironworks of Misery','Shelter Woods','Suffocation Pit']],
 ['Autohaven Wreckers',["Azarov's Resting Place",'Blood Lodge','Gas Heaven',"Wreckers' Yard",'Wretched Shop']],
 ['Coldwind Farm',['Fractured Cowshed','Rancid Abattoir','Rotten Fields','The Thompson House','Torment Creek']],
 ['Crotus Prenn Asylum',['Disturbed Ward',"Father Campbell's Chapel"]],
 ['Backwater Swamp',['The Pale Rose','Grim Pantry']],
 ["Léry's Memorial Institute",['Treatment Theatre']],
 ['Red Forest',["Mother's Dwelling",'The Temple of Purgation']],
 ['Springwood',['Badham Preschool']],
 ['Gideon Meat Plant',['The Game']],
 ['Yamaoka Estate',['Family Residence','Sanctum of Wrath']],
 ['Ormond',['Mount Ormond Resort','Ormond Lake Mine']],
 ['Hawkins National Laboratory',['The Underground Complex']],
 ['Grave of Glenvale',['Dead Dawg Saloon']],
 ['Silent Hill',['Midwich Elementary School']],
 ['Raccoon City',['Raccoon City Police Station East Wing','Raccoon City Police Station West Wing']],
 ['Forsaken Boneyard',['Eyrie of Crows','Dead Sands']],
 ['Withered Isle',['Garden of Joy','Greenville Square',"Freddy Fazbear's Pizza",'Fallen Refuge']],
 ['The Decimated Borgo',['The Shattered Square','Forgotten Ruins']],
 ['Dvarka Deepwood',['Toba Landing','Nostromo Wreckage']],
 ['Sleepless District',["Trickster's Delusion"]],
 ['The Subdivisions',['Hartshorne Mall']]
];
const $=id=>document.getElementById(id),clone=x=>JSON.parse(JSON.stringify(x));
const ids=list=>list.map(x=>x.id),byId=(list,id)=>list.find(x=>x.id===id),sample=(arr,n)=>{const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n)};
const isSurvivor=mode=>[MODES.TRACKER_SURVIVOR,MODES.PERK_SURVIVOR].includes(mode);
const needsKiller=mode=>[MODES.TRACKER_KILLER,MODES.PERK_SINGLE].includes(mode);
const isTracker=mode=>[MODES.TRACKER_SURVIVOR,MODES.TRACKER_KILLER].includes(mode);
const asset=(type,id)=>type==='killer'?`images/killers/${id}.png`:type==='killerPerk'?`images/killer-perks/${id}.png`:type==='item'?`images/items/${id}.png`:`images/perks/${id}.png`;
const dataFor=type=>type==='killer'?KILLERS:type==='killerPerk'?KILLER_PERKS:type==='item'?ITEMS:SURVIVOR_PERKS;
const nameOf=(type,id)=>byId(dataFor(type),id)?.name||id;
const img=(type,id)=>`<img src="${asset(type,id)}" alt="${nameOf(type,id)}" onerror="this.style.visibility='hidden'">`;
let page = 'home', mode = null;
let selectedChallenge = null;
let activeRoles = { survivor: null, killer: null };
let activeRuns = { survivor: null, killer: null };
let pendingSave = Promise.resolve();
let storageBusy = false;
let state=null,db=null,minimized=localStorage.getItem('dbdTrackerFloatMin')==='1',statsSort={maps:{key:'games',dir:'desc'},killers:{key:'games',dir:'desc'}},killerSummaryCache={},killerSummaryLoading={},trophySaveCache=null,trophySaveLoading=false;

function openDb(){return new Promise((resolve,reject)=>{const req=indexedDB.open('DBDMasteryTracker',1);req.onupgradeneeded=()=>req.result.createObjectStore('saves');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
function dbGet(key){return new Promise((resolve,reject)=>{const r=db.transaction('saves').objectStore('saves').get(key);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>reject(r.error);});}
function dbPut(key,value){return new Promise((resolve,reject)=>{const r=db.transaction('saves','readwrite').objectStore('saves').put(value,key);r.onsuccess=()=>resolve();r.onerror=()=>reject(r.error);});}
function fallbackKey(key){return `dbdMasteryTracker:${key}`}
function normalizeLoadedState(s){s=normalizeState(s);if(!s)return s;migrateSurvivorBlankDraft(s);if(isTracker(s.mode)&&s.trackerWindowVersion!==3)migrateTrackerWindow(s);s.currentFourPointStreak=Number(s.currentFourPointStreak)||0;s.bestFourPointStreak=Number(s.bestFourPointStreak)||0;s.statsHistory=Array.isArray(s.statsHistory)?s.statsHistory:clone(s.history||[]);if(s.stage==='complete' && s.completedAt){const legacy=s.completedRuns?.find(run=>run.time===s.completedAt);if(legacy){s.completedRuns=s.completedRuns.filter(run=>run!==legacy);if(isTracker(s.mode)&&s.personalBest===legacy.score)s.personalBest=priorHigh(s);if(isTracker(s.mode)&&s.bestFourPointStreak===legacy.fourPointStreak)s.bestFourPointStreak=Math.max(0,...s.completedRuns.map(run=>run.fourPointStreak||0));}}return s}
async function storageGet(key){if(db)return normalizeLoadedState(await dbGet(key));try{return normalizeLoadedState(JSON.parse(localStorage.getItem(fallbackKey(key)))||null)}catch{return null}}
async function storagePut(key,value){if(db)return dbPut(key,value);localStorage.setItem(fallbackKey(key),JSON.stringify(value))}
function saveKey(m=mode,s=state){return needsKiller(m)?`${m}:${s?.killerId||localStorage.getItem(`dbdTrackerKiller:${m}`)||'none'}`:m}
function queueSave() {
 if (!state) return;
 const key = saveKey(), snapshot = clone(state);
 activeRuns[page] = snapshot;
 if (trophySaveCache) trophySaveCache[key] = snapshot;
 if (killerSummaryCache[mode]) killerSummaryCache[mode][state.killerId] = snapshot;
 pendingSave = pendingSave.then(() => storagePut(key, snapshot)).catch(console.error);
}
const KILLSWITCH_KEY = 'dbdTrackerKillswitch';
const KILLSWITCH_TYPES = {survivorPerk:'Survivor perks',killerPerk:'Killer perks',killer:'Killers'};
let killswitches = {};
try { killswitches = JSON.parse(localStorage.getItem(KILLSWITCH_KEY)) || {}; } catch {}

function isKillswitched(type,id) {
 return Array.isArray(killswitches[type]) && killswitches[type].includes(id);
}
function activePool(type) {
 return ids(dataFor(type)).filter(id => !isKillswitched(type,id));
}
function availableTotal(type, used = []) {
 return new Set([...activePool(type),...used]).size;
}
function rememberKillswitches(run, previous = []) {
 const types = {
  [MODES.PERK_SURVIVOR]: ['survivorPerk'],
  [MODES.PERK_SINGLE]: ['killerPerk'],
  [MODES.PERK_KILLER]: ['killer','killerPerk'],
  [MODES.UNRESTRICTED_KILLER]: ['killer']
 }[run.mode] || [];
 const seen = new Map([...previous,...(run.killswitchHistory || [])].map(entry => [`${entry.type}:${entry.id}`,entry]));
 for (const type of types) for (const id of ids(dataFor(type))) {
  if (isKillswitched(type,id)) seen.set(`${type}:${id}`,{type,id});
 }
 if (run.mode === MODES.PERK_SINGLE && isKillswitched('killer',run.killerId)) {
  seen.set(`killer:${run.killerId}`,{type:'killer',id:run.killerId});
 }
 run.killswitchHistory = [...seen.values()];
}
function totalGames(s = state) {
 if (isTracker(s.mode)) return TRACKER_WINDOW;
 if (s.mode === MODES.PERK_SURVIVOR || s.mode === MODES.PERK_SINGLE) {
  const type = s.mode === MODES.PERK_SURVIVOR ? 'survivorPerk' : 'killerPerk';
  return Math.ceil((availableTotal(type,s.usedPerks) + (s.blankSlotsUsed || 0))/4);
 }
 const killers = availableTotal('killer',s.usedKillers);
 if (s.mode === MODES.PERK_KILLER) {
  return Math.max(killers, Math.ceil((availableTotal('killerPerk',s.usedPerks)+(s.blankSlotsUsed||0))/4));
 }
 return killers;
}
function fresh(m,killerId=null,completedRuns=[],statsHistory=[]){const s={version:1,rarityScaleVersion:2,trackerWindowVersion:3,mode:m,killerId,stage:isTracker(m)?'result':'draft',history:[],statsHistory:clone(statsHistory),matches:[],score:0,personalBest:0,currentFourPointStreak:0,bestFourPointStreak:0,usedPerks:[],usedKillers:[],blankSlotsUsed:0,draft:null,build:null,resultMap:null,resultKiller:null,resultKillerPortraitMode:localStorage.getItem('dbdTrackerPortraitMode')==='1',resultAbandoned:false,undo:null,completedRuns:[...completedRuns],startedAt:new Date().toISOString()};if(!isTracker(m))makeDraft(s);return s}
function maxWindowScore(matches=[],size=TRACKER_WINDOW){let sum=0,best=0;for(let i=0;i<matches.length;i++){sum+=Number(matches[i].value)||0;if(i>=size)sum-=Number(matches[i-size].value)||0;if(i>=size-1)best=Math.max(best,sum)}return best}
function fourPointStreaks(matches=[]){let current=0,best=0;for(const match of matches){if(Number(match.value)===4){current++;best=Math.max(best,current)}else current=0}return {current,best}}
function migrateTrackerWindow(s){const oldMatches=s.matches||[],streaks=fourPointStreaks(oldMatches),best=oldMatches.length>=TRACKER_WINDOW?maxWindowScore(oldMatches):0,recent=oldMatches.length>=TRACKER_WINDOW?oldMatches.slice(-TRACKER_WINDOW):[...oldMatches];s.matches=recent;s.score=recent.reduce((sum,match)=>sum+(Number(match.value)||0),0);s.personalBest=Math.max(best,s.score);s.currentFourPointStreak=streaks.current;s.bestFourPointStreak=Math.max(Number(s.bestFourPointStreak)||0,streaks.best,s.personalBest===TRACKER_MAX?TRACKER_WINDOW:0);s.migratedTrackerHistoryUnavailable=oldMatches.length>TRACKER_WINDOW;if(recent.length>=TRACKER_WINDOW&&s.score<TRACKER_MAX)s.stage='complete';else s.stage='result';s.trackerWindowVersion=3}
function migrateRarityScale(value){if(Array.isArray(value))return value.map(migrateRarityScale);if(!value||typeof value!=='object')return value;for(const [key,current] of Object.entries(value)){if(key==='rarity'&&typeof current==='string')value[key]=current==='Yellow'?'Green':current==='Green'?'Blue':current;else if(key==='addons'&&Array.isArray(current))value[key]=current.map(r=>r==='Yellow'?'Green':r==='Green'?'Blue':r);else if(current&&typeof current==='object')migrateRarityScale(current)}return value}
function normalizeState(s){if(!s)return s;if(s.rarityScaleVersion!==2){migrateRarityScale(s);s.rarityScaleVersion=2}s.resultMap=s.resultMap||null;s.resultKiller=s.resultKiller||null;const portraitPreference=localStorage.getItem('dbdTrackerPortraitMode');s.resultKillerPortraitMode=portraitPreference===null?Boolean(s.resultKillerPortraitMode):portraitPreference==='1';s.resultAbandoned=Boolean(s.resultAbandoned);s.blankSlotsUsed=Number.isInteger(s.blankSlotsUsed)?s.blankSlotsUsed:0;delete s.backpack;if(s.draft){delete s.draft.pendingBackpack;delete s.draft.selectedBackpack;delete s.draft.backpackAtDraft;s.draft.selectedBlankRows=Array.isArray(s.draft.selectedBlankRows)?[...new Set(s.draft.selectedBlankRows.map(Number))]:[];s.draft.selectedBlankCount=Number.isInteger(s.draft.selectedBlankCount)?s.draft.selectedBlankCount:0;if(s.mode===MODES.PERK_SURVIVOR&&Array.isArray(s.draft.items)&&s.draft.items.some(x=>x.id==='no-item')){const kept=s.draft.items.filter(x=>x.id!=='no-item'),available=ids(ITEMS).filter(id=>id!=='no-item'&&!kept.some(x=>x.id===id));while(kept.length<3&&available.length){const id=sample(available,1)[0];available.splice(available.indexOf(id),1);kept.push(rollItemPackage(id))}s.draft.items=kept;if(s.draft.selectedItem==='no-item')s.draft.selectedItem=null}if(s.draft.perkType){s.draft.freeChoice=Boolean(s.draft.freeChoice);s.draft.required=Number.isInteger(s.draft.required)?s.draft.required:(s.draft.rows?.length||s.draft.selected?.length||0);s.draft.initialRows=Array.isArray(s.draft.initialRows)?s.draft.initialRows:clone(s.draft.rows||[]);s.draft.freeOptions=Array.isArray(s.draft.freeOptions)?s.draft.freeOptions:[];}}return s}
function rolling(s=state){return s.matches.slice(0,TRACKER_WINDOW)}
function trackerScore(s=state){return rolling(s).reduce((a,x)=>a+x.value,0)}
function trackerRate(s=state){const games=rolling(s).length;return games?trackerScore(s)/(games*4)*100:0}
function priorHigh(s=state){return Math.max(0,...s.completedRuns.map(x=>x.score))}
function validHistory(s=state){return (s.history||[]).filter(entry=>!entry.abandoned)}
function remainingGames(s=state){return Math.max(0,totalGames(s)-validHistory(s).length)}
const KILLER_ADDON_POOL = ['Brown','Brown','Brown','Brown','Green','Green','Green','Green','Green','Blue','Blue','Blue','Blue','Blue','Purple','Purple','Purple','Purple','Iridescent','Iridescent'];
const SHARED_ITEM_POOL = {items:['Blue','Green','Brown'], addons:['Iridescent','Purple','Blue','Green','Brown']};
// Rarity inventories from the original Tracker project's v2-core.js.
const ITEM_RARITY_POOLS = {
 toolbox: {items:['Purple','Purple','Blue','Blue','Green','Brown'], addons:['Iridescent','Blue','Blue','Green','Green','Green','Green','Green','Brown','Brown','Brown']},
 medkit: {items:['Purple','Blue','Green','Brown'], addons:['Iridescent','Iridescent','Purple','Purple','Blue','Blue','Green','Green','Green','Green','Brown','Brown','Brown']},
 flashlight: {items:['Purple','Blue','Green'], addons:['Iridescent','Purple','Blue','Blue','Green','Green','Green','Green','Green','Brown','Brown','Brown','Brown']},
 map: SHARED_ITEM_POOL,
 key: SHARED_ITEM_POOL,
 'fog-vial': SHARED_ITEM_POOL
};

function rollItemPackage(id) {
 const pool = ITEM_RARITY_POOLS[id];
 return {id, rarity: sample(pool.items,1)[0], addons: sample(pool.addons,2)};
}

function rollKillerAddons() {
 return sample(KILLER_ADDON_POOL,2);
}
function usesFlexibleBlanks(m=state?.mode){return [MODES.PERK_SURVIVOR,MODES.PERK_KILLER,MODES.PERK_SINGLE].includes(m)}
function blankSlotsRemaining(s = state) {
 if (!usesFlexibleBlanks(s.mode)) return 0;
 const type = s.mode === MODES.PERK_SURVIVOR ? 'survivorPerk' : 'killerPerk';
 return Math.max(0,totalGames(s)*4 - availableTotal(type,s.usedPerks) - (s.blankSlotsUsed || 0));
}

function migrateSurvivorBlankDraft(s) {
 const draft = s.draft;
 if (s.mode !== MODES.PERK_SURVIVOR || s.stage !== 'draft' || !Array.isArray(draft?.fillerPerks)) return;
 const fillers = new Set(draft.fillerPerks);
 draft.freeOptions = draft.freeOptions.filter(id => !fillers.has(id));
 draft.selected = draft.selected.filter(id => !fillers.has(id));
 draft.blankRemaining = blankSlotsRemaining(s);
 delete draft.fillerPerks;
}
function perkRows(pool,count){const rows=[],available=[...pool];for(let i=0;i<count;i++){const options=sample(available.filter(id=>!rows.flat().includes(id)),Math.min(3,available.length));rows.push(options.length?options:sample(pool,Math.min(3,pool.length)));}return rows}
function makeDraft(s=state){
 s.stage='draft';s.build=null;
 if(s.mode===MODES.UNRESTRICTED_KILLER){const pool=activePool('killer').filter(id=>!s.usedKillers.includes(id));s.draft={killers:sample(pool,Math.min(3,pool.length)),selectedKiller:null};return;}
 const perkType=s.mode===MODES.PERK_SURVIVOR?'survivorPerk':'killerPerk',all=activePool(perkType),remaining=all.filter(id=>!s.usedPerks.includes(id)),required=Math.min(4,remaining.length),freeChoice=remaining.length<=12;
 const rowCount=usesFlexibleBlanks(s.mode)&&!freeChoice?4:required,rows=freeChoice?[]:perkRows(remaining,rowCount);
 s.draft={perkType,freeChoice,freeOptions:[...remaining],rows:clone(rows),initialRows:clone(rows),selected:freeChoice?[]:Array(rowCount).fill(null),selectedBlankRows:[],selectedBlankCount:0,required,blankRemaining:blankSlotsRemaining(s)};
 if(s.mode===MODES.PERK_SURVIVOR){s.draft.items=sample(ids(ITEMS).filter(id=>id!=='no-item'),3).map(rollItemPackage);s.draft.selectedItem=null;}
 if(s.mode===MODES.PERK_KILLER){const pool=eligibleDraftKillers(s);s.draft.killers=sample(pool,Math.min(3,pool.length)).map(id=>({id,addons:rollKillerAddons()}));s.draft.selectedKiller=null;}
 if(s.mode===MODES.PERK_SINGLE)s.draft.addons=rollKillerAddons();
}
function buildIcon(type,id,title=''){return `<span class="icon" title="${title||nameOf(type,id)}">${img(type,id)}</span>`}
function rarityClass(rarity=''){return String(rarity).toLowerCase().replace(/[^a-z]+/g,'-')}
function rarityMarks(rarities=[],label='Add-ons'){const values=rarities.filter(Boolean);if(!values.length)return '';return `<span class="rarity-line" aria-label="${label}: ${values.join(', ')}">${values.map(r=>`<span class="rarity rarity-${rarityClass(r)}" title="${r}"></span>`).join('')}</span>`}
function itemPackageMarks(item){return `<span class="package-marks"><span class="package-part" title="Item rarity">${rarityMarks([item.rarity],'Item rarity')}</span><span class="package-divider"></span>${rarityMarks(item.addons||[],'Add-ons')}</span>`}
function buildPackage(type,data){const id=data?.id||data,addons=data?.addons||[];return `<span class="build-package">${buildIcon(type,id)}${type==='item'&&data?.rarity?itemPackageMarks(data):rarityMarks(addons)}</span>`}
function challengeName(s=state){if(!s)return MODE_INFO[mode][0];if(needsKiller(s.mode))return `${nameOf('killer',s.killerId)} ${s.mode===MODES.TRACKER_KILLER?'Unrestricted':'All-Perk'}`;return MODE_INFO[s.mode][0]}
function showPage(next) {
 if (storageBusy) return;
 if (page !== next) selectedChallenge = null;
 page = next;
 state = activeRuns[next] || null;
 mode = state?.mode || null;
 render();
 window.scrollTo(0, 0);
}

function setActiveRole(key) {
 activeRoles[page] = key;
 localStorage.setItem(ACTIVE_ROLES_KEY, JSON.stringify(activeRoles));
}

async function beginChallenge(killerId = null) {
 if (storageBusy || state || !ROLE_MODES[page]?.includes(mode)) return;
 storageBusy = true;
 try {
  await pendingSave;
  const key = saveKey(mode, { killerId });
  const previous = await storageGet(key);
  state = fresh(mode, killerId, previous?.completedRuns, previous?.statsHistory);
  state.abandonedRuns = previous?.abandonedRuns || [];
  if (isTracker(mode)) {
   state.personalBest = previous?.personalBest || 0;
   state.bestFourPointStreak = previous?.bestFourPointStreak || 0;
  }
  setActiveRole(key);
  render();
 } finally {
  storageBusy = false;
 }
}

function abandonChallenge() {
 if (!state || storageBusy || !confirm('Abandon this challenge? Your current run will end. Statistics and completed runs stay saved.')) return;
 releaseChallenge(true);
}

function archiveAbandonedRun(run) {
 if (run.history.length) (run.abandonedRuns ||= []).push({time:new Date().toISOString(), history:clone(run.history)});
}

function releaseChallenge(abandoned = false) {
 if (abandoned) archiveAbandonedRun(state);
 const key = saveKey();
 const previous = state;
 const archive = fresh(mode, state.killerId, state.completedRuns, state.statsHistory);
 archive.abandonedRuns = previous.abandonedRuns || [];
 archive.personalBest = previous.personalBest;
 archive.bestFourPointStreak = previous.bestFourPointStreak;
 if (trophySaveCache) trophySaveCache[key] = archive;
 if (killerSummaryCache[mode]) killerSummaryCache[mode][state.killerId] = archive;
 pendingSave = pendingSave.then(() => storagePut(key, archive)).catch(console.error);
 setActiveRole(null);
 activeRuns[page] = null;
 showPage(page);
}

function startAgain(){const previous=state,oldRuns=previous?.completedRuns||[];if(previous)archiveAbandonedRun(previous);state=fresh(mode,previous?.killerId||null,oldRuns,previous?.statsHistory||previous?.history||[]);state.abandonedRuns=previous?.abandonedRuns||[];if(isTracker(mode)){state.personalBest=previous?.personalBest||0;state.bestFourPointStreak=previous?.bestFourPointStreak||0}render()}
async function loadKillerSummaries(targetMode){if(killerSummaryCache[targetMode]||killerSummaryLoading[targetMode])return;killerSummaryLoading[targetMode]=true;const pairs=await Promise.all(KILLERS.map(async killer=>[killer.id,await storageGet(`${targetMode}:${killer.id}`)]));killerSummaryCache[targetMode]=Object.fromEntries(pairs);killerSummaryLoading[targetMode]=false;if(mode===targetMode&&!state)renderSetup()}
function killerSelectionStats(killerId){const saved=killerSummaryCache[mode]?.[killerId];if(!saved)return '';if(mode===MODES.TRACKER_KILLER&&(saved.personalBest>0||saved.matches?.length>=TRACKER_WINDOW))return `<span class="killer-save-stats single-stat"><span><small>Personal best</small><strong>${saved.personalBest||trackerScore(saved)}</strong></span></span>`;if(mode===MODES.PERK_SINGLE&&(saved.completedRuns?.length||0)>0)return `<span class="killer-save-stats single-stat"><span><small>Personal best</small><strong>${priorHigh(saved)}</strong></span></span>`;return ''}

function renderNav() {
 $('modeNav').innerHTML = [['home','⌂','Home'],['survivor','Survivor','Survivor'],['killer','Killer','Killer']].map(([id,label,name]) =>
  `<button type="button" class="theme-${id} ${page===id?'selected':''}" data-page="${id}" aria-label="${name}" ${page===id?'aria-current="page"':''}>${label}</button>`
 ).join('');
 $('modeNav').querySelectorAll('[data-page]').forEach(button => button.onclick = () => showPage(button.dataset.page));
 $('homeLogo').onclick = () => showPage('home');
}

function renderKillswitchSettings() {
 const area = $('killswitchOptions');
 if (area.childElementCount) return;
 for (const [type,label] of Object.entries(KILLSWITCH_TYPES)) {
  const group = document.createElement('details');
  const title = document.createElement('summary');
  const grid = document.createElement('div');
  grid.className = 'killer-grid killswitch-grid';
  const refresh = () => { title.textContent = `${label} · ${dataFor(type).length-activePool(type).length} disabled`; };
  refresh();
  group.append(title,grid);
  group.ontoggle = () => {
   if (!group.open || grid.childElementCount) return;
   for (const {id,name} of dataFor(type)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'killer-choice killswitch-option';
    button.innerHTML = img(type,id);
    const caption = document.createElement('span');
    caption.textContent = name;
    button.append(caption);
    const update = () => button.setAttribute('aria-pressed',String(isKillswitched(type,id)));
    update();
    button.onclick = () => {
     if (storageBusy) return;
     const disabled = new Set(killswitches[type] || []);
     if (disabled.has(id)) disabled.delete(id);
     else disabled.add(id);
     killswitches[type] = [...disabled];
     localStorage.setItem(KILLSWITCH_KEY,JSON.stringify(killswitches));
     for (const [role,run] of Object.entries(activeRuns)) {
      if (!run) continue;
      rememberKillswitches(run);
      const snapshot = clone(run), key = activeRoles[role];
      if (trophySaveCache) trophySaveCache[key] = snapshot;
      pendingSave = pendingSave.then(() => storagePut(key,snapshot)).catch(console.error);
     }
     update();
     refresh();
     renderHome();
    };
    grid.append(button);
   }
  };
  area.append(group);
 }
}

function renderHome() {
 renderKillswitchSettings();
 $('viewStatistics').onclick = () => showPage('stats');
 $('exportFullBackup').onclick = exportFullBackup;
 $('importFullBackup').onchange = importFullBackup;
 $('homeChallenges').innerHTML = Object.keys(ROLE_MODES).map(role => {
  const run = activeRuns[role], label = role === 'survivor' ? 'Survivor' : 'Killer';
  const played = run && (isTracker(run.mode) ? run.matches.length : validHistory(run).length);
  return `<article class="home-challenge theme-${role}"><h3>${label}</h3>${run ? `<strong>${challengeName(run)}</strong><p>Matches played ${played}/${totalGames(run)} · ${run.score} ${role==='survivor'?'escapes':'kills'}</p><progress value="${run.score}" max="${totalGames(run)*4}" aria-label="${label} score progress"></progress>` : ''}<button type="button" data-open-role="${role}">${run ? 'View challenge' : `Start ${role} challenge`}</button></article>`;
 }).join('');
 $('homeChallenges').querySelectorAll('[data-open-role]').forEach(button => button.onclick = () => showPage(button.dataset.openRole));
 $('wipeLocalSave').onclick = wipeLocalSave;
}

const FULL_BACKUP_FORMAT = 'dbd-mastery-tracker-backup';

async function readAllTrackerSaves() {
 if (!db) {
  const prefix = fallbackKey('');
  return Object.fromEntries(Object.keys(localStorage).filter(key => key.startsWith(prefix))
   .map(key => [key.slice(prefix.length), JSON.parse(localStorage.getItem(key))]));
 }
 return new Promise((resolve, reject) => {
  const request = db.transaction('saves').objectStore('saves').openCursor();
  const saves = Object.create(null);
  request.onerror = () => reject(request.error);
  request.onsuccess = () => {
   const cursor = request.result;
   if (!cursor) return resolve(saves);
   saves[cursor.key] = cursor.value;
   cursor.continue();
  };
 });
}

async function exportFullBackup() {
 if (storageBusy) return;
 await pendingSave;
 try {
  const saves = await readAllTrackerSaves();
  const backup = {format: FULL_BACKUP_FORMAT, version: 1, activeRoles, saves, killswitches};
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup)], {type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'dbd-mastery-tracker-full-backup.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
 } catch (error) {
  console.error(error);
  alert('The Tracker backup could not be exported.');
 }
}

function validateFullBackup(backup) {
 if (backup?.format !== FULL_BACKUP_FORMAT || backup.version !== 1 ||
     !backup.saves || typeof backup.saves !== 'object' || Array.isArray(backup.saves) ||
     !backup.activeRoles || typeof backup.activeRoles !== 'object') throw new Error('Invalid backup format.');
 for (const [key, save] of Object.entries(backup.saves)) {
  if (save?.version !== 1 || !Object.values(MODES).includes(save.mode) ||
      (needsKiller(save.mode) && (typeof save.killerId !== 'string' || !save.killerId)) ||
      key !== saveKey(save.mode, save) ||
      !['draft','result','complete'].includes(save.stage) ||
      !['history','matches','completedRuns','usedPerks','usedKillers'].every(field => Array.isArray(save[field])) ||
      !Number.isFinite(save.score) || (save.stage === 'draft' && !save.draft)) throw new Error('Invalid challenge save.');
 }
 for (const [role, modes] of Object.entries(ROLE_MODES)) {
  const key = backup.activeRoles[role];
  if (key !== null && (typeof key !== 'string' || !Object.hasOwn(backup.saves,key) || !modes.includes(backup.saves[key].mode))) {
   throw new Error('Invalid active challenge.');
  }
 }
}

async function replaceTrackerSaves(saves, previous) {
 if (db) {
  await new Promise((resolve, reject) => {
   const transaction = db.transaction('saves', 'readwrite');
   const records = transaction.objectStore('saves');
   transaction.oncomplete = resolve;
   transaction.onabort = () => reject(transaction.error);
   records.clear();
   for (const [key, save] of Object.entries(saves)) records.put(save, key);
  });
  return;
 }
 try {
  for (const key of Object.keys(previous)) localStorage.removeItem(fallbackKey(key));
  for (const [key, save] of Object.entries(saves)) localStorage.setItem(fallbackKey(key), JSON.stringify(save));
 } catch (error) {
  for (const key of Object.keys(saves)) localStorage.removeItem(fallbackKey(key));
  for (const [key, save] of Object.entries(previous)) localStorage.setItem(fallbackKey(key), JSON.stringify(save));
  throw error;
 }
}

async function importFullBackup(event) {
 const file = event.target.files[0];
 event.target.value = '';
 if (!file || storageBusy) return;
 storageBusy = true;
 try {
  const backup = JSON.parse(await file.text());
  validateFullBackup(backup);
  const roles = {survivor: backup.activeRoles.survivor, killer: backup.activeRoles.killer};
  const runs = Object.fromEntries(Object.entries(roles).map(([role, key]) =>
   [role, key ? normalizeLoadedState(clone(backup.saves[key])) : null]));
  if (!confirm('Replace all local Tracker challenges, statistics and trophies with this backup?')) return;
  await pendingSave;
  const previous = await readAllTrackerSaves();
  const oldRoles = localStorage.getItem(ACTIVE_ROLES_KEY);
  localStorage.setItem(ACTIVE_ROLES_KEY, JSON.stringify(roles));
  try {
   await replaceTrackerSaves(backup.saves, previous);
  } catch (error) {
   if (oldRoles === null) localStorage.removeItem(ACTIVE_ROLES_KEY);
   else localStorage.setItem(ACTIVE_ROLES_KEY, oldRoles);
   throw error;
  }
  activeRoles = roles;
  activeRuns = runs;
  if (backup.killswitches && typeof backup.killswitches === 'object') {
   killswitches = Object.fromEntries(Object.keys(KILLSWITCH_TYPES).map(type => [
    type, Array.isArray(backup.killswitches[type]) ? backup.killswitches[type].filter(id => ids(dataFor(type)).includes(id)) : []
   ]));
   localStorage.setItem(KILLSWITCH_KEY, JSON.stringify(killswitches));
   $('killswitchOptions').replaceChildren();
  }
  trophySaveCache = {};
  for (const [key, save] of Object.entries(backup.saves)) trophySaveCache[key] = normalizeLoadedState(save);
  killerSummaryCache = {};
  render();
 } catch (error) {
  console.error(error);
  alert('The full Tracker backup could not be imported.');
 } finally {
  storageBusy = false;
 }
}

async function wipeLocalSave() {
 if (storageBusy || !confirm('Erase all local DBD Mastery Tracker runs, statistics and trophies in this browser?')) return;
 storageBusy = true;
 try {
  await pendingSave;
  if (db) await new Promise((resolve, reject) => {
   const transaction = db.transaction('saves', 'readwrite');
   transaction.objectStore('saves').clear();
   transaction.oncomplete = resolve;
   transaction.onabort = () => reject(transaction.error);
  });
  for (const key of Object.keys(localStorage)) {
   if (key.startsWith('dbdMasteryTracker:') || key.startsWith('dbdTrackerKiller:') || key === ACTIVE_ROLES_KEY || key === 'dbdTrackerActiveMode') localStorage.removeItem(key);
  }
  activeRoles = { survivor: null, killer: null };
  activeRuns = { survivor: null, killer: null };
  trophySaveCache = {};
  killerSummaryCache = {};
  render();
 } catch (error) {
  console.error(error);
  alert('The local save could not be cleared.');
 } finally {
  storageBusy = false;
 }
}
function renderSetup() {
 const area = $('setup');
 if (state) {
  const summary = needsKiller(mode)
   ? `<span class="active-killer-summary">${img('killer',state.killerId)}<strong>${challengeName()}</strong></span>`
   : `<strong>${challengeName()}</strong>`;
  area.innerHTML = `<div class="mode-row">${summary}<button id="resetChallenge">Reset this run</button><button id="abandonChallenge" class="danger">Abandon challenge</button></div>`;
  $('resetChallenge').onclick = () => { if (confirm('Reset the current run? Completed-run records stay saved.')) startAgain(); };
  $('abandonChallenge').onclick = abandonChallenge;
  return;
 }
 if (!mode) {
  const options = ROLE_MODES[page].map(id => {
   const [name, description] = MODE_INFO[id];
   const selected = id === selectedChallenge;
   const points = description.match(/[^.]+(?:\.|$)/g).map(point => `<span>– ${point.trim()}</span>`).join('');
   const matches = totalGames({mode:id});
   return `<button type="button" class="${selected?'selected':''}" data-challenge="${id}" aria-pressed="${selected}"><strong>${name}</strong><span>${matches} ${matches === 1 ? 'match' : 'matches'}${isTracker(id) ? ' · before overtime' : ''}</span>${points}</button>`;
  }).join('');
  area.innerHTML = `<h2>Choose a ${page === 'survivor' ? 'Survivor' : 'Killer'} challenge</h2>
   <div class="challenge-options">${options}</div>
   ${selectedChallenge ? `<h3>Guide</h3><div class="guide">${guideContent(selectedChallenge)}</div>` : ''}
   <div class="history-actions"><button type="button" id="beginSelectedChallenge" class="primary" ${selectedChallenge?'':'disabled'}>Begin challenge</button></div>`;
  area.querySelectorAll('[data-challenge]').forEach(button => button.onclick = () => {
   if (storageBusy) return;
   selectedChallenge = button.dataset.challenge;
   renderSetup();
   area.querySelector(`[data-challenge="${selectedChallenge}"]`).focus();
  });
  $('beginSelectedChallenge').onclick = () => {
   if (storageBusy || !selectedChallenge) return;
   mode = selectedChallenge;
   if (needsKiller(mode)) render();
   else beginChallenge();
  };
  return;
 }
 if(needsKiller(mode)){if(!killerSummaryCache[mode])loadKillerSummaries(mode);area.innerHTML=`<button id="backToChallenges">Back to challenges</button><h2>Choose a Killer</h2><p class="muted">Choose who you want to play for this challenge.${killerSummaryLoading[mode]?' Loading saved records…':''}</p><div class="killer-grid">${KILLERS.map(k=>`<button class="killer-choice ${isKillswitched('killer',k.id)?'killswitched-option':''}" data-killer="${k.id}" ${isKillswitched('killer',k.id)?'disabled':''}>${img('killer',k.id)}<span class="killer-choice-name">${k.name}</span>${killerSelectionStats(k.id)}</button>`).join('')}</div>`;area.querySelectorAll('[data-killer]').forEach(b=>b.onclick=()=>beginChallenge(b.dataset.killer));$('backToChallenges').onclick=()=>showPage(page);}
}
function guideContent(mode) {
 const survivor = isSurvivor(mode);
 const tracker = isTracker(mode);
 const draftRules = {
  [MODES.PERK_SURVIVOR]: 'Draft an item and perks each match. Use every Survivor perk across the run. Use the required blank slots in any builds.',
  [MODES.PERK_KILLER]: 'Draft a Killer, add-ons and perks each match. Play every Killer and use every Killer perk.',
  [MODES.PERK_SINGLE]: 'Play your chosen Killer throughout. Draft perks each match with randomly assigned add-ons.',
  [MODES.UNRESTRICTED_KILLER]: 'Draft a different Killer each match and bring any build. Play every Killer once.'
 };
 const scoring = survivor ? 'team escapes' : 'kills';
 const hatchResult = survivor ? 'report 0 escapes' : 'report 4 kills';
 const run = tracker
  ? 'Play 25 valid matches with any build. The first 25 valid results determine your score.'
  : `Play ${totalGames({mode})} valid matches. ${draftRules[mode]}`;
 return `
  <p><strong>Run:</strong> ${run}</p>
  <p><strong>Scoring:</strong> Each match earns 0–4 points based on ${scoring}.</p>
  <p><strong>Hatch rule:</strong> If a Survivor escapes through the Hatch before all five generators are completed, ${hatchResult}.</p>
  ${survivor ? `<p><strong>Abandoned matches:</strong> Count toward statistics and stay in Match History. They do not count toward the challenge score or match total.${tracker ? '' : ' Replay the same build.'}</p>` : ''}
  ${tracker
   ? '<p><strong>God Gamer:</strong> Score 4 in each of your first 25 valid matches to enter overtime. Each additional 4-point result extends the streak. The first valid result below 4 ends the run.</p>'
   : ''}
 `;
}
function renderGuide() { $('guide').innerHTML = guideContent(mode); }
function scoreStats(){if(!state)return '';
 if(isTracker(mode)){const filling=state.matches.length<TRACKER_WINDOW,score=trackerScore(),rate=trackerRate(),overtime=!filling&&state.score===TRACKER_MAX&&state.stage!=='complete';return `<div class="stat ${filling?'':'success'}"><strong>${score}</strong><span>Current score / ${TRACKER_MAX}</span></div><div class="stat"><strong>${filling?`${state.matches.length}/${TRACKER_WINDOW}`:`${TRACKER_WINDOW}/${TRACKER_WINDOW}`}</strong><span>Matches played</span></div><div class="stat"><strong>${rate.toFixed(1)}%</strong><span>${isSurvivor(mode)?'Escape':'Kill'} rate</span></div><div class="stat"><strong>${state.personalBest||'—'}</strong><span>Personal best</span></div>${overtime?`<div class="stat success"><strong>${state.currentFourPointStreak}</strong><span>God Gamer 4-point streak</span></div>`:''}`;}
 const total=totalGames(),played=validHistory().length,high=priorHigh(),remaining=total-played,unbeatable=state.stage!=='complete'&&high>0&&state.score+4*remaining<=high,blankStat=usesFlexibleBlanks(state.mode)?`<div class="stat"><strong>${blankSlotsRemaining()}</strong><span>Blank perk slots remaining</span></div>`:'';return `<div class="stat"><strong>${state.score}</strong><span>Current score / ${total*4}</span></div><div class="stat"><strong>${played}/${total}</strong><span>Matches played</span></div><div class="stat"><strong>${high||'—'}</strong><span>Personal best</span></div><div class="stat"><strong>${remaining}</strong><span>Matches remaining</span></div>${blankStat}${unbeatable?`<div class="stat warning"><strong>Record locked</strong><span>The high score can no longer be beaten this run.</span></div>`:''}`;}
function renderScore(){ $('scoreArea').innerHTML=state?scoreStats():'<p class="muted">Start or select a challenge to see its score.</p>';}

function chosenDraftPerks(d=state.draft){return (d.selected||[]).filter(Boolean)}
const perkWikiCache = new Map();
const perkWikiBase = 'https://deadbydaylight.wiki.gg';

function perkOption(type,id,selected,source,row) {
 const name = nameOf(type,id);
 return `<div class="perk-option ${selected?'selected':''}"><button type="button" class="perk-pick ${isKillswitched(type,id)?'killswitched-option':''}" ${isKillswitched(type,id)?'disabled':''} data-perk-id="${id}" data-source="${source}" ${row==null?'':`data-row="${row}"`}>${img(type,id)}<span>${name}</span></button><button type="button" class="perk-wiki-help" data-perk-help="${id}" data-perk-type="${type}" aria-label="Perk description">?</button></div>`;
}

function perkWikiList(type) {
 return type === 'killerPerk' ? ['Killers','#List_of_Killer_Perks'] : ['Perks','#Survivor_Perks'];
}

async function fetchPerkList(title) {
 const params = new URLSearchParams({action:'parse',page:title,redirects:'1',prop:'text',format:'json',formatversion:'2',origin:'*'});
 const response = await fetch(`${perkWikiBase}/api.php?${params}`, {credentials:'omit'});
 if (!response.ok) throw new Error(`Wiki request failed: HTTP ${response.status}`);
 const data = await response.json();
 if (!data.parse?.text) throw new Error('Wiki list unavailable');
 return new DOMParser().parseFromString(data.parse.text, 'text/html');
}

function perkNameKey(name) {
 return (name || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
}

function findPerkDescription(page, name) {
 const key = perkNameKey(name);
 for (const row of page.querySelectorAll('tr')) {
  const cells = Array.from(row.cells);
  const titleIndex = cells.findIndex(cell => perkNameKey(cell.textContent) === key ||
   Array.from(cell.querySelectorAll('a')).some(link => perkNameKey(link.textContent) === key));
  if (titleIndex < 0) continue;
  const descriptions = cells.slice(titleIndex+1)
   .map(cell => (cell.innerText || cell.textContent).trim())
   .filter(text => text.length > 35);
  if (descriptions.length) return descriptions.sort((a,b) => b.length-a.length)[0];
 }
 throw new Error('Perk row or description unavailable');
}

async function fetchPerkDescription(type, name) {
 const [title] = perkWikiList(type);
 if (!perkWikiCache.has(title)) {
  perkWikiCache.set(title, fetchPerkList(title).catch(error => {
   perkWikiCache.delete(title);
   throw error;
  }));
 }
 return findPerkDescription(await perkWikiCache.get(title), name);
}

let perkHelpTimer, perkFetchTimer;
function hidePerkHelp() {
 clearTimeout(perkHelpTimer);
 clearTimeout(perkFetchTimer);
 $('perkWikiTooltip')?.remove();
}

function showPerkHelp(button) {
 if ($('perkWikiTooltip')?.anchor === button) return;
 hidePerkHelp();
 const name = nameOf(button.dataset.perkType, button.dataset.perkHelp);
 const tooltip = document.createElement('div');
 tooltip.id = 'perkWikiTooltip';
 tooltip.className = 'perk-wiki-tooltip';
 tooltip.anchor = button;
 const description = document.createElement('div');
 description.setAttribute('role','status');
 description.textContent = 'Loading perk description…';
 const source = document.createElement('a');
 const [list, anchor] = perkWikiList(button.dataset.perkType);
 source.href = `${perkWikiBase}/wiki/${list}${anchor}`;
 source.target = '_blank';
 source.rel = 'noopener noreferrer';
 source.textContent = 'Read on Dead by Daylight Wiki';
 tooltip.append(description, source);
 document.body.append(tooltip);
 positionPerkHelp(tooltip);
 tooltip.onpointerenter = () => clearTimeout(perkHelpTimer);
 tooltip.onpointerleave = schedulePerkHelpClose;
 tooltip.onfocusout = schedulePerkHelpClose;
 perkFetchTimer = setTimeout(async () => {
  try {
   description.textContent = await fetchPerkDescription(button.dataset.perkType, name);
  } catch (error) {
   console.warn('Perk Wiki tooltip:', name, error);
   description.textContent = 'Perk description unavailable.';
  }
  if (tooltip.isConnected) positionPerkHelp(tooltip);
 }, 250);
}

function positionPerkHelp(tooltip) {
 const rect = tooltip.anchor.getBoundingClientRect();
 const margin = 8, gap = 4;
 const width = tooltip.offsetWidth, height = tooltip.offsetHeight;
 const below = rect.bottom + gap, above = rect.top - gap - height;
 const maxTop = window.innerHeight - height - margin;
 let left = rect.left, top = below;
 if (below > maxTop) {
  if (above >= margin) top = above;
  else {
   const right = rect.right + gap, leftSide = rect.left - gap - width;
   if (right + width <= window.innerWidth - margin) left = right;
   else if (leftSide >= margin) left = leftSide;
   top = rect.top;
  }
 }
 tooltip.style.left = `${Math.max(margin, Math.min(left, window.innerWidth - width - margin))}px`;
 tooltip.style.top = `${Math.max(margin, Math.min(top, maxTop))}px`;
}

window.addEventListener('resize', () => {
 const tooltip = $('perkWikiTooltip');
 if (tooltip) positionPerkHelp(tooltip);
});

function schedulePerkHelpClose() {
 clearTimeout(perkHelpTimer);
 perkHelpTimer = setTimeout(() => {
  const tooltip = $('perkWikiTooltip');
  if (tooltip && !tooltip.contains(document.activeElement) && !tooltip.anchor.matches(':hover,:focus')) hidePerkHelp();
 }, 160);
}

document.addEventListener('pointerover', event => {
 const button = event.target.closest?.('[data-perk-help]');
 if (button) showPerkHelp(button);
});
document.addEventListener('pointerout', event => {
 if (event.target.closest?.('[data-perk-help]')) schedulePerkHelpClose();
});
document.addEventListener('focusin', event => {
 const button = event.target.closest?.('[data-perk-help]');
 if (button) showPerkHelp(button);
});
document.addEventListener('focusout', event => {
 if (event.target.closest?.('[data-perk-help]')) schedulePerkHelpClose();
});
document.addEventListener('click', event => {
 const button = event.target.closest?.('[data-perk-help]');
 if (button) showPerkHelp(button);
 else if (!event.target.closest?.('.perk-wiki-tooltip')) hidePerkHelp();
});
document.addEventListener('keydown', event => {
 if (event.key === 'Escape') hidePerkHelp();
});
window.addEventListener('scroll', hidePerkHelp);
function eligibleDraftKillers(run = state) {
 const pool = activePool('killer');
 const unused = pool.filter(id => !run.usedKillers.includes(id));
 return unused.length || run.mode !== MODES.PERK_KILLER ? unused : pool;
}
function draftHasKillswitch(draft) {
 return (draft.killers || []).some(option => isKillswitched('killer',option.id || option)) ||
  [...(draft.rows || []).flat(), ...(draft.freeOptions || [])].some(id => draft.perkType && isKillswitched(draft.perkType,id));
}
function rerollKillswitchedOptions() {
 const draft = state.draft;
 const log = draft.killswitchRerolls ||= [];
 const record = (type,from,to) => log.push({type,from,to:to || null});
 if (draft.killers) {
  const displayed = new Set(draft.killers.map(option => option.id || option));
  const candidates = eligibleDraftKillers().filter(id => !displayed.has(id));
  draft.killers = draft.killers.map(option => {
   const id = option.id || option;
   if (!isKillswitched('killer',id)) return option;
   const [replacement] = sample(candidates,1);
   record('killer',id,replacement);
   if (draft.selectedKiller === id) draft.selectedKiller = null;
   if (!replacement) return null;
   candidates.splice(candidates.indexOf(replacement),1);
   return typeof option === 'string' ? replacement : {id:replacement,addons:rollKillerAddons()};
  }).filter(Boolean);
 }
 if (draft.perkType) {
  const type = draft.perkType;
  const pool = activePool(type).filter(id => !state.usedPerks.includes(id));
  if (draft.freeChoice) {
   for (const id of draft.freeOptions.filter(id => isKillswitched(type,id))) record(type,id,null);
   draft.freeOptions = pool;
   draft.selected = draft.selected.filter(id => pool.includes(id));
  } else {
   const displayed = new Set(draft.rows.flat());
   draft.rows = draft.rows.map((row,index) => row.map(id => {
    if (!isKillswitched(type,id)) return id;
    const [replacement] = sample(pool.filter(candidate => !displayed.has(candidate)),1);
    record(type,id,replacement);
    if (draft.selected[index] === id) draft.selected[index] = null;
    if (replacement) displayed.add(replacement);
    return replacement;
   }).filter(Boolean));
   if (pool.length <= 12) {
    draft.freeChoice = true;
    draft.freeOptions = pool;
    draft.selected = draft.selected.filter(Boolean);
   }
  }
 }
 render();
}
function bindKillswitchReroll() {
 const button = $('rerollKillswitch');
 if (button) button.onclick = rerollKillswitchedOptions;
}
function renderDraft(){const a=$('actionArea'),d=state.draft;$('actionTitle').textContent='Build draft';
 if (d.killers && !d.killers.length) {
  const pool = eligibleDraftKillers();
  d.killers = sample(pool,3).map(id => state.mode === MODES.PERK_KILLER ? {id,addons:rollKillerAddons()} : id);
 }
 if (d.freeChoice && d.perkType) {
  const available = activePool(d.perkType).filter(id => !state.usedPerks.includes(id));
  d.freeOptions = [...new Set([...d.freeOptions,...available])];
 }
 const reroll = draftHasKillswitch(d) ? '<button type="button" class="danger" id="rerollKillswitch">Reroll killswitched options</button>' : '';
 if(state.mode===MODES.UNRESTRICTED_KILLER){a.innerHTML=`<div class="draft-section"><h3>Choose a Killer</h3><div class="draft-row">${d.killers.map(id=>choice('killer',id,d.selectedKiller===id,'')).join('')}</div></div>${reroll}`;a.querySelectorAll('[data-id]').forEach(button => button.onclick = () => { d.selectedKiller = button.dataset.id; submitBuild(); });bindKillswitchReroll();return;}
 const special=state.mode===MODES.PERK_SURVIVOR?`<div class="draft-section"><h3>Choose an item package <span class="help-tooltip item-rarity-help" tabindex="0" data-tooltip="The color on the left shows the item rarity. The colors on the right show the add-on rarities." aria-label="The color on the left shows the item rarity. The colors on the right show the add-on rarities.">?</span></h3><div class="draft-row">${d.items.map(x=>choice('item',x.id,d.selectedItem===x.id,itemPackageMarks(x))).join('')}</div></div>`:state.mode===MODES.PERK_KILLER?`<div class="draft-section"><h3>Choose a Killer</h3><div class="draft-row">${d.killers.map(x=>choice('killer',x.id,d.selectedKiller===x.id,rarityMarks(x.addons))).join('')}</div></div>`:state.mode===MODES.PERK_SINGLE?`<div class="locked-build specific-killer-draft"><div class="specific-killer-card">${buildIcon('killer',state.killerId)}<strong>${nameOf('killer',state.killerId)}</strong>${rarityMarks(d.addons)}</div></div>`:'';
 const loadoutHeading = `<div class="perk-slot-heading"><h3>Build your loadout</h3><span>Blank perk slots remaining: <strong>${blankSlotsRemaining()}</strong> <span class="help-tooltip blank-slot-help" tabindex="0" data-tooltip="To use a blank perk slot, leave a slot without selecting a perk." aria-label="To use a blank perk slot, leave a slot without selecting a perk.">?</span></span></div>`;
 const perks=d.freeChoice?`<div class="draft-section">${loadoutHeading}<div class="free-perk-grid">${d.freeOptions.map(id=>perkOption(d.perkType,id,d.selected.includes(id),'free')).join('')}</div></div>`:`<div class="draft-section">${loadoutHeading}<div class="perk-slot-grid">${d.rows.map((row,i)=>`<section class="perk-slot-card"><div class="perk-slot-heading"><span>Perk slot ${i+1}</span></div><div class="perk-slot-options">${row.map(id=>perkOption(d.perkType,id,d.selected[i]===id,'row',i)).join('')}</div></section>`).join('')}</div></div>`;
 a.innerHTML=`${special}${reroll}${perks}<button id="submitBuild" class="primary">Submit build</button>`;bindChoices();bindKillswitchReroll();$('submitBuild').onclick=submitBuild;
}
function choice(type,id,selected,extra){return `<button class="choice ${selected?'selected':''} ${isKillswitched(type,id)?'killswitched-option':''}" ${isKillswitched(type,id)?'disabled':''} data-type="${type}" data-id="${id}">${img(type,id)}<span>${nameOf(type,id)}</span>${extra?`<span class="choice-extra">${extra}</span>`:''}</button>`}
function bindChoices(){const area=$('actionArea'),d=state.draft;area.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const id=b.dataset.id,type=b.dataset.type;if(type==='item')d.selectedItem=id;else if(type==='killer')d.selectedKiller=id;render();});area.querySelectorAll('[data-perk-id]').forEach(b=>b.onclick=()=>{const id=b.dataset.perkId;if(b.dataset.source==='free'){const at=d.selected.indexOf(id);if(at>=0)d.selected.splice(at,1);else if(d.selected.length<4)d.selected.push(id);return render()}const row=Number(b.dataset.row);if(d.selected[row]===id)d.selected[row]=null;else if(!chosenDraftPerks(d).includes(id)){d.selected[row]=id}render();});}
function showSubmittedBuild() {
 render();
 requestAnimationFrame(() => {
  const target = $('actionArea').querySelector('.locked-build');
  if (!target) return;
  const offset = $('modeNav').getBoundingClientRect().height + 12;
  window.scrollTo({top: window.scrollY + target.getBoundingClientRect().top - offset, behavior: 'instant'});
 });
}
function submitBuild(){const d=state.draft;if(draftHasKillswitch(d))return alert('Reroll the killswitched options first.');if(state.mode===MODES.UNRESTRICTED_KILLER){if(!d.selectedKiller)return alert('Choose a Killer.');state.build={killer:d.selectedKiller,draft:clone(d)};state.usedKillers.push(d.selectedKiller);state.stage='result';return showSubmittedBuild();}
 const chosen=chosenDraftPerks(d),blanks=4-chosen.length;if(blanks<0||blanks>blankSlotsRemaining())return alert('You cannot use more blank perk slots than the run requires.');if(new Set(chosen).size!==chosen.length)return alert('A perk can only appear once in a build.');if(state.mode===MODES.PERK_SURVIVOR&&!d.selectedItem)return alert('Choose an item package.');if(state.mode===MODES.PERK_KILLER&&!d.selectedKiller)return alert('Choose a Killer.');
 state.build={perks:chosen,blankSlots:blanks,perkType:d.perkType,draft:clone(d)};const newPerks=chosen.filter(id=>!state.usedPerks.includes(id));state.usedPerks.push(...newPerks);if(usesFlexibleBlanks())state.blankSlotsUsed=(state.blankSlotsUsed||0)+blanks;if(state.mode===MODES.PERK_SURVIVOR)state.build.item=clone(d.items.find(x=>x.id===d.selectedItem));if(state.mode===MODES.PERK_KILLER){state.build.killer=clone(d.killers.find(x=>x.id===d.selectedKiller));state.usedKillers.push(d.selectedKiller);}if(state.mode===MODES.PERK_SINGLE)state.build.killer={id:state.killerId,addons:[...d.addons]};state.stage='result';showSubmittedBuild();}
function blankBuildIcons(count=0){return Array.from({length:count},()=>'<span class="blank-build-icon" title="Blank perk slot">∅</span>').join('')}
function buildSummary(){if(!state.build)return '';const b=state.build,icons=[];if(b.killer)icons.push(buildPackage('killer',b.killer));if(b.item)icons.push(buildPackage('item',b.item));(b.perks||[]).forEach(id=>icons.push(buildIcon(b.perkType,id)));return `<div class="locked-build"><h3>Locked-in build</h3><div class="build-icons">${icons.join('')}${blankBuildIcons(b.blankSlots)}</div></div>`}
function mapPicker(){return `<label class="result-field"><span>Map</span><select id="resultMap"><option value="">Not recorded</option>${MAPS.map(([realm,maps])=>`<optgroup label="${realm}">${maps.map(map=>`<option value="${map}" ${state.resultMap===map?'selected':''}>${map}</option>`).join('')}</optgroup>`).join('')}</select></label>`}
function opponentKillerPicker(){const selected=state.resultKiller,portrait=state.resultKillerPortraitMode,preview=selected?`<span class="opponent-preview">${img('killer',selected)}<strong>${nameOf('killer',selected)}</strong></span>`:'<span class="muted">Not recorded</span>';const list=`<div class="opponent-list"><select id="resultKiller"><option value="">Not recorded</option>${KILLERS.map(k=>`<option value="${k.id}" ${selected===k.id?'selected':''}>${k.name}</option>`).join('')}</select>${preview}</div>`;const portraits=`<div class="opponent-portrait-grid"><button type="button" class="opponent-none ${selected?'':'selected'}" data-opponent-killer="">Not recorded</button>${KILLERS.map(k=>`<button type="button" class="opponent-portrait ${selected===k.id?'selected':''}" data-opponent-killer="${k.id}" title="${k.name}">${img('killer',k.id)}<span>${k.name}</span></button>`).join('')}</div>`;return `<div class="opponent-field"><div class="opponent-field-heading"><span>Opponent Killer</span><label class="portrait-toggle"><input id="resultKillerPortraitMode" type="checkbox" ${portrait?'checked':''}> Portrait mode</label></div>${portrait?portraits:list}</div>`}
function abandonmentControl(){const explanation='You may mark the match Abandoned if a teammate disconnects or deliberately gives away a hook state while the Killer has no more than 4 hook states, unless a Survivor has already died or the entire team is slugged.';return `<label class="abandonment-control"><input id="resultAbandoned" type="checkbox" ${state.resultAbandoned?'checked':''}><span>Abandoned</span><span class="help-tooltip" tabindex="0" data-tooltip="${explanation}" aria-label="${explanation}">?</span></label>`}
function matchDetails(){const survivor=isSurvivor(mode);return `<section class="result-option match-details"><div class="result-option-heading"><div><strong>Match details</strong> <span class="muted">Optional</span></div>${survivor?abandonmentControl():''}</div><div class="match-details-grid ${survivor?'':'map-only'}">${mapPicker()}${survivor?opponentKillerPicker():''}</div></section>`}
function bindResultOptions(){const map=$('resultMap');if(map)map.onchange=()=>{state.resultMap=map.value||null;queueSave()};const killer=$('resultKiller');if(killer)killer.onchange=()=>{state.resultKiller=killer.value||null;render()};const toggle=$('resultKillerPortraitMode');if(toggle)toggle.onchange=()=>{state.resultKillerPortraitMode=toggle.checked;localStorage.setItem('dbdTrackerPortraitMode',toggle.checked?'1':'0');render()};$('actionArea').querySelectorAll('[data-opponent-killer]').forEach(button=>button.onclick=()=>{state.resultKiller=button.dataset.opponentKiller||null;render()});const abandoned=$('resultAbandoned');if(abandoned)abandoned.onchange=()=>{state.resultAbandoned=abandoned.checked;queueSave()}}
function renderResult(){const a=$('actionArea'),noun=isSurvivor(mode)?'escapes':'kills';$('actionTitle').textContent='Report result';a.innerHTML=`${isTracker(mode)?'':buildSummary()}<div class="result-grid">${[0,1,2,3,4].map(v=>`<button class="result-button" data-result="${v}"><strong>${v}</strong><span>${noun}</span></button>`).join('')}</div><div class="result-options">${matchDetails()}</div>`;bindResultOptions();a.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>recordResult(Number(b.dataset.result)));}
function nextBuild() {
 if (state.mode === MODES.PERK_SURVIVOR) {
  const validBuilds = new Set(validHistory().map(match => JSON.stringify(match.build)));
  const replay = state.history.find(match => match.abandoned && match.build &&
   !validBuilds.has(JSON.stringify(match.build)));
  if (replay) {
   state.build = clone(replay.build);
   state.stage = 'result';
   return;
  }
 }
 makeDraft();
}

function finishAttempt() {
 state.stage = 'complete';
 state.completedAt ||= new Date().toISOString();
}

function overtimeConflict(matches = state.matches, score = state.score) {
 return matches.length > TRACKER_WINDOW &&
  (score < TRACKER_MAX || matches.slice(TRACKER_WINDOW, -1).some(match => match.value !== 4));
}

function currentTrophyStreak(limited) {
 const matches = limited ? state.matches.slice(0, TRACKER_WINDOW) : state.matches;
 if (!isTracker(mode) || state.score !== TRACKER_MAX || !matches.length) return 0;
 return fourPointStreaks(matches.at(-1).value === 4 ? matches : matches.slice(0,-1)).current;
}

function claimTrophy() {
 if (storageBusy || state?.stage !== 'complete') return;
 const tracker = isTracker(mode);
 const limited = tracker && overtimeConflict();
 const matches = limited ? state.matches.slice(0, TRACKER_WINDOW) : state.matches;
 const cutoff = limited ? state.history.findIndex(match => match.time === matches.at(-1).time) : -1;
 const history = cutoff >= 0 ? state.history.slice(0, cutoff + 1) : state.history;
 const streak = currentTrophyStreak(limited);
 const run = {time: state.completedAt, score: state.score, games: tracker ? TRACKER_WINDOW : validHistory().length, fourPointStreak: streak, history: clone(history), killswitches: clone(state.killswitchHistory || []), note: (state.trophyNote || '').trim()};
 const existing = state.completedRuns.findIndex(previous => previous.time === run.time);
 if (existing < 0) state.completedRuns.push(run);
 else state.completedRuns[existing] = run;
 if (tracker) {
  state.personalBest = Math.max(state.personalBest || 0, run.score);
  state.bestFourPointStreak = Math.max(state.bestFourPointStreak || 0, streak);
 }
 releaseChallenge();
}
function recordResult(value){state.undo=clone(state);const entry={time:new Date().toISOString(),value,role:isSurvivor(mode)?'survivor':'killer',build:state.build?clone(state.build):null,map:state.resultMap||null,opponentKiller:isSurvivor(mode)?state.resultKiller||null:null,abandoned:isSurvivor(mode)&&state.resultAbandoned};state.history.push(entry);state.statsHistory=Array.isArray(state.statsHistory)?state.statsHistory:[];state.statsHistory.push(clone(entry));state.resultMap=null;state.resultKiller=null;state.resultAbandoned=false;if(entry.abandoned)return render();state.matches.push({time:entry.time,value});
 if (isTracker(mode)) {
  state.currentFourPointStreak = value === 4 ? state.currentFourPointStreak + 1 : 0;
  if (state.matches.length <= TRACKER_WINDOW) state.score += value;
  if (state.matches.length >= TRACKER_WINDOW && (state.score < TRACKER_MAX || value < 4)) finishAttempt();
  return render();
 }
 state.score += value;
 if (validHistory().length >= totalGames()) finishAttempt();
 else nextBuild();
 render();
}
function undo(){if(!state?.undo)return;const seen=state.killswitchHistory;state=state.undo;rememberKillswitches(state,seen);state.undo=null;render()}
function renderAction() {
 if (state.stage !== 'complete' && needsKiller(mode) && isKillswitched('killer',state.killerId)) {
  $('actionTitle').textContent = 'Killer killswitched';
  $('actionArea').textContent = 'Re-enable this Killer from Home to continue this run.';
  return;
 }
 if (state.stage === 'complete') {
  const limited = isTracker(mode) && overtimeConflict();
  const max = totalGames()*4, percent = max ? state.score/max*100 : 0;
  const tier = TROPHY_TIERS.find(([,threshold]) => percent >= threshold)?.[0];
  const trophy = {allPerk:usesFlexibleBlanks(state.mode), name:challengeName(), tier, score:state.score, max, percent,
   survivor:isSurvivor(mode), killerId:state.killerId, isTracker:isTracker(mode), streak:currentTrophyStreak(limited)};
  $('actionTitle').textContent = 'Run complete';
  $('actionArea').innerHTML = `${tier
   ? `<div class="claim-trophy-preview trophy-entry trophy-${trophyClass(tier)}"><div class="trophy-card">${trophyCardContent(trophy)}</div></div>`
   : `<div class="stat"><strong>${state.score}/${max}</strong><span>Final score · Ash starts at 50%</span></div>`}
   <p>Review and edit your results in Match History before finishing.</p>
   ${limited ? '<p class="notice">Only the first 25 valid matches count toward the trophy.</p>' : ''}
   ${tier ? '<label class="trophy-note-field">Trophy note (optional)<textarea id="trophyNote" maxlength="500" rows="3"></textarea></label>' : ''}
   <div class="history-actions">
    <button id="claimTrophy" type="button" class="primary">${tier?'Claim trophy':'Finish run'}</button>
   </div>`;
  const note = $('trophyNote');
  if (note) {
   note.value = state.trophyNote || '';
   note.oninput = () => { state.trophyNote = note.value; queueSave(); };
  }
  $('claimTrophy').onclick = claimTrophy;
  if (copy) copy.onclick = () => copyTrophyImage(copy, trophy);
  return;
 }
 state.stage === 'draft' ? renderDraft() : renderResult();
}

function historyIcons(entry){const b=entry.build;if(!b)return '<span class="muted">—</span>';const out=[];if(b.killer)out.push(buildPackage('killer',b.killer));if(b.item)out.push(buildPackage('item',b.item));(b.perks||[]).forEach(id=>out.push(buildIcon(b.perkType,id)));return `<div class="history-icons">${out.join('')}${blankBuildIcons(b.blankSlots)}</div>`}
function historyNotes(entry){const notes=[];if(entry.map)notes.push(`<span class="history-note map-note"><strong>Map</strong>${entry.map}</span>`);if(entry.opponentKiller)notes.push(`<span class="history-note killer-note">${buildIcon('killer',entry.opponentKiller)}<span><strong>Opponent</strong>${nameOf('killer',entry.opponentKiller)}</span></span>`);if(entry.abandoned)notes.push('<span class="history-note abandoned-note">Abandoned</span>');return notes.length?`<div class="history-notes">${notes.join('')}</div>`:'<span class="muted">—</span>'}
function auditOptions(type,options,selected){return `<div class="audit-options">${options.map(raw=>{const id=raw.id||raw,chosen=Array.isArray(selected)?selected.includes(id):selected===id,marks=raw?.addons?(type==='item'?itemPackageMarks(raw):rarityMarks(raw.addons)):'';return `<span class="audit-option ${chosen?'chosen':''}">${img(type,id)}<small>${nameOf(type,id)}</small>${marks}</span>`}).join('')}</div>`}
function draftAudit(entry){const b=entry.build,d=b?.draft;if(!d)return '';const parts=[];if(d.killers)parts.push(`<h4>Killer options</h4>${auditOptions('killer',d.killers,b.killer?.id||b.killer)}`);if(d.items)parts.push(`<h4>Item options</h4>${auditOptions('item',d.items,b.item?.id)}`);if(d.freeChoice)parts.push(`<h4>Free-choice perks</h4>${auditOptions(d.perkType,d.freeOptions||[],b.perks||[])}`);else if(d.initialRows)parts.push(d.initialRows.map((r,i)=>`<h4>Perk row ${i+1}</h4>${auditOptions(d.perkType,r,b.perks||[])}`).join(''));if(d.killswitchRerolls?.length)parts.push(`<h4>Killswitch rerolls</h4><ul>${d.killswitchRerolls.map(({type,from,to}) => `<li>${escapeTrophyNote(nameOf(type,from))} → ${to ? escapeTrophyNote(nameOf(type,to)) : 'Removed'}</li>`).join('')}</ul>`);return `<details><summary>Show draft</summary><div class="draft-audit">${parts.join('')}</div></details>`}
function historyTable(entries=[], editable=false, showDraft=true){return `<div class="history-table-wrap"><table class="history-table"><thead><tr><th>#</th><th>Result</th>${showDraft?'<th class="history-build">Build</th><th class="history-draft">Draft</th>':''}<th>Notes</th><th>Time</th>${editable?'<th scope="col">Edit</th>':''}</tr></thead><tbody>${[...entries].reverse().map((e,i)=>`<tr><td>${entries.length-i}</td><td><strong>${e.value}</strong> ${e.role==='survivor'?'escapes':'kills'}</td>${showDraft?`<td class="history-build">${historyIcons(e)}</td><td class="history-draft">${draftAudit(e)}</td>`:''}<td>${historyNotes(e)}</td><td><small>${new Date(e.time).toLocaleString()}</small></td>${editable?`<td><button type="button" data-edit-match="${entries.length-i-1}" aria-label="Edit match ${entries.length-i}">Edit</button></td>`:''}</tr>`).join('')}</tbody></table></div>`}
function renderDraftPools() {
 const panel = $('draftPools');
 panel.hidden = !usesFlexibleBlanks(state.mode);
 if (panel.hidden) return;

 const survivor = state.mode === MODES.PERK_SURVIVOR;
 const pools = [[survivor ? 'survivorPerk' : 'killerPerk', survivor ? 'Survivor perks' : 'Killer perks', state.usedPerks]];
 if (state.mode === MODES.PERK_KILLER) pools.push(['killer', 'Killers', state.usedKillers]);

 $('draftPoolLists').innerHTML = pools.map(([type, label, usedIds]) => {
  const used = [...new Set(usedIds)];
  const remaining = activePool(type).filter(id => !used.includes(id));
  return `<section class="stats-block"><h3>${label}</h3><div class="draft-pool-columns">${[['Used', used], ['Remaining', remaining]].map(([heading, pool]) =>
   `<section><h4>${heading} · ${pool.length}</h4>${pool.length
    ? `<ul class="draft-pool-list">${pool.map(id => `<li>${buildIcon(type,id)}</li>`).join('')}</ul>`
    : '<p class="muted">None</p>'}</section>`).join('')}</div></section>`;
 }).join('');
}

function renderTrophyTargets() {
 const maximum = totalGames()*4;
 const unit = isSurvivor(state.mode) ? 'escapes' : 'kills';
 const area = $('trophyTargets');
 if (!maximum) {
  area.textContent = 'No matches available with the current Killswitch settings.';
  return;
 }
 area.innerHTML = `<div class="trophy-grid">${[...TROPHY_TIERS].reverse().map(([tier, threshold]) => {
  const score = Math.ceil(maximum*threshold/100);
  const trophy = {allPerk:usesFlexibleBlanks(state.mode), tier, survivor:isSurvivor(state.mode), killerId:state.killerId};
  return `<div class="trophy-entry trophy-${trophyClass(tier)}"><div class="trophy-card trophy-target-card">
   ${trophyBadge(trophy)}<div><strong>${tier}</strong><span>${score} ${unit}</span></div>
  </div></div>`;
 }).join('')}</div>`;
}

function renderHistory() {
 renderTrophyTargets();
 renderDraftPools();
 const area = $('historyArea');
 area.innerHTML = state.history.length ? historyTable(state.history, true, !isTracker(state.mode)) : '<p class="muted">No matches logged yet.</p>';
 area.querySelectorAll('[data-edit-match]').forEach(button => {
  button.onclick = () => openMatchEditor(Number(button.dataset.editMatch));
 });
}

function openMatchEditor(index) {
 const run = state, entry = run.history[index], dialog = $('matchEditor');
 const survivor = entry.role === 'survivor';
 const result = $('editResult'), map = $('editMap'), killer = $('editKiller');
 result.replaceChildren(...[0,1,2,3,4].map(value => new Option(`${value} ${survivor?'escapes':'kills'}`, value)));
 map.replaceChildren(new Option('Not recorded', ''));
 for (const [realm, maps] of MAPS) {
  const group = document.createElement('optgroup');
  group.label = realm;
  group.append(...maps.map(name => new Option(name, name)));
  map.append(group);
 }
 killer.replaceChildren(new Option('Not recorded', ''), ...KILLERS.map(k => new Option(k.name, k.id)));
 for (const [select, value] of [[result, entry.value], [map, entry.map], [killer, entry.opponentKiller]]) {
  if (value != null && !Array.from(select.options).some(option => option.value === String(value))) select.add(new Option(value, value));
  select.value = value ?? '';
 }
 $('editKillerField').hidden = !survivor;
 $('editAbandonedField').hidden = !survivor;
 $('editAbandoned').checked = Boolean(entry.abandoned);
 $('editError').textContent = '';
 $('cancelMatchEdit').onclick = () => dialog.close();
 $('matchEditForm').onsubmit = event => {
  event.preventDefault();
  if (state !== run) return dialog.close();
  const error = editMatch(index, {value: Number(result.value), map: map.value || null, opponentKiller: survivor ? killer.value || null : null, abandoned: survivor && $('editAbandoned').checked});
  if (error) $('editError').textContent = error;
  else { dialog.close(); render(); }
 };
 dialog.showModal();
}

function editMatch(index, updates) {
 const entry = state.history[index], updated = {...entry, ...updates};
 const tracker = isTracker(mode);
 const history = state.history.map((match, i) => i === index ? updated : match);
 const matches = validHistory({history}).map(({time,value}) => ({time,value}));
 const resultChanged = Boolean(entry.abandoned) !== Boolean(updated.abandoned) ||
  (!updated.abandoned && entry.value !== updated.value);
 const score = (tracker ? matches.slice(0, TRACKER_WINDOW) : matches)
  .reduce((sum, match) => sum + match.value, 0);
 state.undo = clone({...state, undo: null});
 state.history = history;
 state.statsHistory = state.statsHistory.map(match => match.time === entry.time ? {...match, ...updates} : match);
 state.matches = matches;
 state.score = score;
 if (tracker && resultChanged) {
  const limited = overtimeConflict(matches, score);
  state.currentFourPointStreak = fourPointStreaks(limited ? matches.slice(0, TRACKER_WINDOW) : matches).current;
  if (matches.length >= TRACKER_WINDOW && (limited || score < TRACKER_MAX || matches.at(-1).value < 4)) finishAttempt();
  else {
   state.stage = 'result';
   delete state.completedAt;
  }
 } else if (resultChanged && !tracker) {
  if (matches.length >= totalGames()) finishAttempt();
  else if (state.stage === 'complete') {
   delete state.completedAt;
   nextBuild();
  }
 }
 return null;
}
function aggregateStats(field, entries){const groups=new Map();for(const entry of entries){if(!entry[field])continue;const key=entry[field],row=groups.get(key)||{id:key,games:0,escapes:0,kills:0};row.games++;if(entry.role==='survivor'){row.escapes+=entry.value;row.kills+=4-entry.value}else{row.kills+=entry.value;row.escapes+=4-entry.value}groups.set(key,row)}return [...groups.values()].map(row=>({...row,escapeRate:row.games?row.escapes/(row.games*4)*100:0,killRate:row.games?row.kills/(row.games*4)*100:0}))}
function sortedStats(rows,type){const {key,dir}=statsSort[type],factor=dir==='asc'?1:-1;return [...rows].sort((a,b)=>{const av=key==='name'?(type==='killers'?nameOf('killer',a.id):a.id):a[key],bv=key==='name'?(type==='killers'?nameOf('killer',b.id):b.id):b[key];return typeof av==='string'?av.localeCompare(bv)*factor:((av||0)-(bv||0))*factor})}
function statHeading(label,key,type){const active=statsSort[type].key===key,arrow=active?(statsSort[type].dir==='asc'?' ↑':' ↓'):'';return `<button type="button" class="stat-sort ${active?'active':''}" data-stat-type="${type}" data-stat-key="${key}">${label}${arrow}</button>`}
function statsTable(type,rows){const isKiller=type==='killers';if(!rows.length)return `<p class="muted">No ${isKiller?'opponent Killer':'map'} data recorded yet.</p>`;return `<div class="stats-table-wrap"><table class="stats-table"><thead><tr><th>${statHeading(isKiller?'Killer':'Map','name',type)}</th><th>${statHeading('Games','games',type)}</th><th>${statHeading('Escapes','escapes',type)}</th><th>${statHeading('Kills','kills',type)}</th><th>${statHeading('Escape rate','escapeRate',type)}</th><th>${statHeading('Kill rate','killRate',type)}</th></tr></thead><tbody>${sortedStats(rows,type).map(row=>`<tr><td>${isKiller?`<span class="stats-killer">${buildIcon('killer',row.id)}<strong>${nameOf('killer',row.id)}</strong></span>`:`<strong>${row.id}</strong>`}</td><td>${row.games}</td><td>${row.escapes}</td><td>${row.kills}</td><td>${row.escapeRate.toFixed(1)}%</td><td>${row.killRate.toFixed(1)}%</td></tr>`).join('')}</tbody></table></div>`}
function renderStats(entries, survivor){const area=$('statsArea');if(!area)return;const maps=aggregateStats('map', entries),killers=survivor?aggregateStats('opponentKiller', entries):[];area.innerHTML=`<section class="stats-block"><h3>Maps</h3>${statsTable('maps',maps)}</section>${survivor?`<section class="stats-block"><h3>Opponent Killers</h3>${statsTable('killers',killers)}</section>`:''}`;area.querySelectorAll('[data-stat-key]').forEach(button=>button.onclick=()=>{const type=button.dataset.statType,key=button.dataset.statKey,current=statsSort[type];statsSort[type]={key,dir:current.key===key&&current.dir==='desc'?'asc':'desc'};renderStats(entries, survivor)})}

function renderRunStatistics(keys, saves, survivor) {
 const unit = survivor ? 'escapes' : 'kills';
 const runs = [];
 const distributions = keys.map((key,index) => {
  const save = saves[index];
  const [modeId,killerId] = key.split(':');
  const label = challengeName({mode:modeId,killerId});
  for (const [records,status] of [[save?.completedRuns,'Completed'],[save?.abandonedRuns,'Abandoned']]) {
   for (const run of records || []) runs.push({run,status,label,modeId});
  }
  const counts = [0,0,0,0,0];
  for (const {value} of save?.statsHistory || save?.history || []) {
   if (Number.isInteger(value) && value >= 0 && value <= 4) counts[value]++;
  }
  const total = counts.reduce((sum,count) => sum + count, 0);
  return `<section class="stats-block"><h3>${label}</h3>${total ? `<div class="stats-table-wrap"><table class="stats-table">
   <thead><tr><th>Result</th><th>Matches</th><th>Share</th></tr></thead>
   <tbody>${counts.map((count,value) => `<tr><th scope="row">${value} ${unit}</th><td>${count}</td><td>${(count/total*100).toFixed(1)}%</td></tr>`).join('')}</tbody>
  </table></div>` : '<p class="muted">No matches logged yet.</p>'}</section>`;
 }).join('');
 runs.sort((a,b) => (Date.parse(b.run.time)||0) - (Date.parse(a.run.time)||0));
 const history = runs.map(({run,status,label,modeId}) => `<details class="trophy-history">
  <summary>${label} · ${status} · ${new Date(run.time).toLocaleString()}</summary>
  ${run.history?.length ? historyTable(run.history,false,!isTracker(modeId)) : '<p class="muted">Match history is unavailable for this run.</p>'}
 </details>`).join('');
 $('runStatistics').innerHTML = `<h2>Result distribution</h2>${distributions}
  <section class="stats-block"><h2>Run history</h2>${history || '<p class="muted">No archived runs yet.</p>'}</section>`;
}

let statsRequest = 0;
async function loadStatistics() {
 const request = ++statsRequest;
 const category = $('statsCategory').value;
 const killerId = $('statsKiller').value;
 $('statsKillerField').hidden = category !== 'single';
 const keys = category === 'single'
  ? [`${MODES.TRACKER_KILLER}:${killerId}`, `${MODES.PERK_SINGLE}:${killerId}`]
  : ROLE_MODES[category].filter(id => !needsKiller(id));
 $('statsArea').textContent = 'Loading statistics…';
 $('runStatistics').replaceChildren();
 try {
  await pendingSave;
  const saves = await Promise.all(keys.map(key => storageGet(key)));
  if (page !== 'stats' || request !== statsRequest) return;
  const entries = saves.flatMap(save => save?.statsHistory || save?.history || []);
  renderStats(entries, category === 'survivor');
  renderRunStatistics(keys, saves, category === 'survivor');
 } catch (error) {
  console.error(error);
  if (page === 'stats' && request === statsRequest) $('statsArea').textContent = 'Statistics could not be loaded.';
 }
}

function openStatistics() {
 const killer = $('statsKiller');
 if (!killer.options.length) {
  killer.replaceChildren(...KILLERS.map(({name,id}) => new Option(name,id)));
 }
 $('statsCategory').onchange = killer.onchange = loadStatistics;
 $('statsHome').onclick = () => showPage('home');
 loadStatistics();
}
function trophyDescriptors() {
 const generalModes = [MODES.TRACKER_SURVIVOR, MODES.PERK_SURVIVOR, MODES.UNRESTRICTED_KILLER, MODES.PERK_KILLER];
 const general = generalModes.map(id => [id, id, MODE_INFO[id][0]]);
 const single = [MODES.TRACKER_KILLER, MODES.PERK_SINGLE].flatMap(id =>
  KILLERS.map(killer => [id, `${id}:${killer.id}`, challengeName({mode:id,killerId:killer.id})]));
 return [...general, ...single];
}
async function loadTrophySaves(){if(trophySaveCache||trophySaveLoading)return;trophySaveLoading=true;const pairs=await Promise.all(trophyDescriptors().map(async([,key])=>[key,await storageGet(key)]));trophySaveCache=Object.fromEntries(pairs);trophySaveLoading=false;renderTrophies()}
function trophiesFor([challengeMode, key, name]) {
 const saved = state && saveKey(mode,state) === key ? state : trophySaveCache?.[key];
 if (!saved) return [];
 return (saved.completedRuns || []).flatMap(run => {
 const max = (run.games || totalGames(saved))*4;
 const percent = run.score/max*100;
 const tier = TROPHY_TIERS.find(([,threshold]) => percent >= threshold);
 return tier ? [{allPerk:usesFlexibleBlanks(challengeMode),name,key,time:run.time,survivor:isSurvivor(challengeMode),killerId:needsKiller(challengeMode)?key.split(':')[1]:null,tier:tier[0],percent,score:run.score,max,streak:run.fourPointStreak||0,isTracker:isTracker(challengeMode),history:run.history,note:run.note,killswitches:run.killswitches}] : [];
 });
}
function trophyClass(tier){return tier.toLowerCase().replace(/[^a-z]+/g,'-')}
// New power icons can be added as trophyicons/<killer-id>.png.

function trophyBadge(trophy) {
 const role = trophy.survivor ? 'survivor' : 'killer';
 const folder = 'images/trophyicons/';
 const frame = `${folder}320px-IconHelpLoading_${role}.png`;
 const id = trophy.killerId;
 const power = id && KILLERS.some(killer => killer.id === id)
  ? `<span class="trophy-power" hidden><img alt="" src="${folder}${id}.png" onload="this.parentElement.hidden=false" onerror="this.parentElement.hidden=true"></span>` : '';
 const plus = trophy.tier.endsWith('+') ? '<span class="trophy-plus"></span>' : '';
 const claws = trophy.tier === 'God Gamer' ? '<span class="trophy-claws"><i></i><i></i><i></i></span>' : '';
 return `<span class="trophy-badge trophy-badge-${role}" aria-hidden="true"><span class="trophy-frame"><img src="${frame}" alt=""></span>${power}${plus}${claws}</span>`;
}
function trophyModeMark(trophy) {
 return trophy.allPerk ? '<span class="trophy-mode-mark" role="img" aria-label="All-Perk" title="All-Perk"><i></i><i></i><i></i><i></i></span>' : '';
}
function trophyCardContent(t, showHistory = false) { return `${trophyBadge(t)}<div><small>${t.name}</small><strong>${t.tier}</strong><span>${t.score}/${t.max} · ${t.percent.toFixed(0)}%</span>${t.tier==='God Gamer'&&t.isTracker?`<em>${Math.max(TRACKER_WINDOW,t.streak)}-game 4-point streak</em>`:'<em aria-hidden="true" style="visibility:hidden">&nbsp;</em>'}${showHistory ? '<span class="trophy-expand"><span class="history-open-label">History</span><span class="history-close-label">Close history</span></span>' : ''}</div>${trophyModeMark(t)}`; }
function escapeTrophyNote(note) {
 const element = document.createElement('span');
 element.textContent = note;
 return element.innerHTML;
}
function trophyNoteIcon(note) {
 return note ? `<span class="trophy-note-icon" tabindex="0" aria-label="Trophy note">✎<span class="trophy-note-popup">${escapeTrophyNote(note)}</span></span>` : '';
}
function trophyGrid(trophies) { return `<div class="trophy-grid">${trophies.map(t=>`<details class="trophy-entry trophy-${trophyClass(t.tier)}"><summary class="trophy-card">${trophyCardContent(t, true)}${trophyNoteIcon(t.note)}</summary><div class="trophy-history">${t.killswitches?.length ? `<p><strong>Killswitched during run</strong> · ${t.killswitches.map(({type,id}) => escapeTrophyNote(nameOf(type,id))).join(', ')}</p>` : ''}${t.note ? `<p class="trophy-note">${escapeTrophyNote(t.note)}</p>` : ''}${t.history?.length?historyTable(t.history, false, !t.isTracker):'<p class="muted">Match history is unavailable for this older completed attempt.</p>'}</div></details>`).join('')}</div>`; }



function renderTrophies() {
 const area = $('trophyArea');
 const toggle = $('trophyListView');
 if (!area || !toggle) return;
 toggle.onchange = renderTrophies;
 if (!trophySaveCache) {
  area.innerHTML = '<p class="muted">Loading trophies…</p>';
  loadTrophySaves();
  return;
 }
 const trophies = trophyDescriptors().flatMap(trophiesFor)
  .sort((a,b) => (Date.parse(b.time)||0)-(Date.parse(a.time)||0));
 if (!trophies.length) {
  area.innerHTML = '<p class="muted">Reach at least 50% of a challenge maximum to earn its first trophy.</p>';
  return;
 }
 if (!toggle.checked) {
  area.innerHTML = trophyGrid(trophies);
  return;
 }
 area.innerHTML = trophyDescriptors().map(([, key, label]) => {
  const category = trophies.filter(trophy => trophy.key === key);
  if (!category.length) return '';
  const tiers = TROPHY_TIERS.map(([tier]) => {
   const group = category.filter(trophy => trophy.tier === tier);
   return group.length ? `<details class="panel"><summary>${tier} · ${group.length}</summary>${trophyGrid(group)}</details>` : '';
  }).join('');
  return `<details class="panel"><summary>${label} · ${category.length}</summary>${tiers}</details>`;
 }).join('');
}
function floatContent(overtime){const survivor=isSurvivor(mode),unit=survivor?'escapes':'kills',rateLabel=survivor?'Escape':'Kill';if(isTracker(mode)){const played=state.matches.length;if(overtime)return `<h3>${challengeName()}</h3><strong>God Gamer Overtime</strong><p>4-point streak: ${state.stage==='complete'?currentTrophyStreak(overtimeConflict()):state.currentFourPointStreak} games</p>`;return `<h3>${challengeName()}</h3><strong>${trackerScore()} ${unit}</strong><p>Matches played ${played}/${TRACKER_WINDOW} · ${rateLabel} rate ${trackerRate().toFixed(1)}%</p>`;}const total=totalGames(),played=validHistory().length,rate=played?state.score/(played*4)*100:0;return `<h3>${challengeName()}</h3><strong>${state.score} ${unit}</strong><p>Matches played ${played}/${total} · ${rateLabel} rate ${rate.toFixed(1)}%</p><p>Personal best: ${priorHigh()||'—'} ${unit}</p>`}
function scoreProgress(){const maximum=isTracker(mode)?TRACKER_MAX:totalGames()*4;return maximum?Math.min(100,Math.max(0,state.score/maximum*100)):0}
function renderFloating(){const a=$('floatingScore');if(!state){a.innerHTML='';return;}const overtime=isTracker(mode)&&state.matches.length>=TRACKER_WINDOW&&state.score===TRACKER_MAX;a.classList.toggle('god-gamer-overtime',overtime);a.classList.toggle('minimized',minimized);a.classList.toggle('survivor-score',isSurvivor(mode));a.classList.toggle('killer-score',!isSurvivor(mode));a.innerHTML=minimized?'<button id="floatToggle" class="float-toggle" title="Show score">★</button>':`<div class="floating-card"><button id="floatToggle" class="float-toggle" title="Minimize">−</button>${floatContent(overtime)}${overtime?'':`<div class="progress-track" aria-label="Score progress"><div class="progress-fill" style="width:${scoreProgress()}%"></div></div>`}</div>`;$('floatToggle').onclick=()=>{minimized=!minimized;localStorage.setItem('dbdTrackerFloatMin',minimized?'1':'0');renderFloating();};}
function exportSave(){if(!state)return;const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`dbd-mastery-tracker-${saveKey().replace(':','-')}.json`;a.click();URL.revokeObjectURL(url)}
function importSave(ev){const target=state,file=ev.target.files[0];ev.target.value='';if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const incoming=JSON.parse(reader.result);if(state!==target)return;if(incoming.version!==1||incoming.mode!==mode||(needsKiller(mode)&&incoming.killerId!==state?.killerId)||storageBusy)throw new Error();state=normalizeLoadedState(incoming);render();}catch{alert('This save is not compatible with the selected challenge.');}};reader.readAsText(file)}
function bindGlobal(){$('undoBtn').disabled=!state?.undo;$('undoBtn').onclick=undo;$('exportBtn').disabled=!state;$('exportBtn').onclick=exportSave;$('importInput').onchange=importSave;}
function render() {
 document.body.dataset.page = page;
 $('homeView').hidden = page !== 'home';
 $('statsView').hidden = page !== 'stats';
 $('setup').hidden = !ROLE_MODES[page];
 $('challengeView').hidden = !state;
 renderNav();
 if (page === 'home') renderHome();
 else if (page === 'stats') openStatistics();
 else renderSetup();
 if (state) {
  rememberKillswitches(state);
  if (!isTracker(mode) && state.stage === 'draft' && validHistory().length >= totalGames() && validHistory().length) finishAttempt();
  if (!isTracker(mode) && state.stage === 'complete' && validHistory().length < totalGames()) {
   delete state.completedAt;
   nextBuild();
  }
  renderFloating();
  renderGuide(); renderScore(); renderAction(); renderHistory(); bindGlobal();
  queueSave();
 } else renderFloating();
 renderTrophies();
}
async function boot() {
 try { db = await openDb(); }
 catch (error) { console.warn('IndexedDB unavailable; using localStorage fallback.', error); }
 const savedRoles = localStorage.getItem(ACTIVE_ROLES_KEY);
 if (savedRoles) {
  try { Object.assign(activeRoles, JSON.parse(savedRoles)); }
  catch (error) { console.warn('Could not read the active challenges.', error); }
 } else {
  const lastMode = localStorage.getItem('dbdTrackerActiveMode');
  for (const role of Object.keys(ROLE_MODES)) {
   const candidates = [...ROLE_MODES[role]].sort((a,b) => Number(b===lastMode)-Number(a===lastMode));
   for (const candidate of candidates) {
    const killerId = localStorage.getItem(`dbdTrackerKiller:${candidate}`);
    if (needsKiller(candidate) && !killerId) continue;
    const key = saveKey(candidate, { killerId });
    if (await storageGet(key)) { activeRoles[role] = key; break; }
   }
  }
  localStorage.setItem(ACTIVE_ROLES_KEY, JSON.stringify(activeRoles));
 }
 for (const role of Object.keys(ROLE_MODES)) {
  if (activeRoles[role]) activeRuns[role] = await storageGet(activeRoles[role]);
 }
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

import { useMemo,useState } from 'react';
import { Plus, Search } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader.jsx';
import ActivityForm from '../components/timeline/ActivityForm.jsx';
import CompletionForm from '../components/timeline/CompletionForm.jsx';
import ActivityList from '../components/timeline/ActivityList.jsx';
import { useDayBloomStore } from '../store/useDayBloomStore.js';
import { validateActivity } from '../services/activityService.js';
import { CATEGORIES,STATUSES } from '../constants/categories.js';
import { dateKey,formatDate,addDays } from '../utils/dateUtils.js';
export default function MyDayPage(){
 const activities=useDayBloomStore(s=>s.activities),add=useDayBloomStore(s=>s.addActivity),update=useDayBloomStore(s=>s.updateActivity),remove=useDayBloomStore(s=>s.deleteActivity),duplicate=useDayBloomStore(s=>s.duplicateActivity),setStatus=useDayBloomStore(s=>s.setStatus);
 const [date,setDate]=useState(dateKey()),[editor,setEditor]=useState(null),[completion,setCompletion]=useState(null),[category,setCategory]=useState('All categories'),[status,setStatusFilter]=useState('All statuses'),[search,setSearch]=useState('');
 const todays=useMemo(()=>activities.filter(a=>a.date===date&&a.title.toLowerCase().includes(search.toLowerCase())&&(category==='All categories'||a.category===category)&&(status==='All statuses'||a.status===status)).sort((a,b)=>a.startTime.localeCompare(b.startTime)),[activities,date,search,category,status]);
 const onSave=data=>{const error=validateActivity(data,activities,editor?.id);if(error)return error;editor?.id?update(editor.id,data):add(data);return '';};
 return <main className="page"><PageHeader eyebrow="Your personal timeline" title="My Day" description="Make room for what matters, one moment at a time." action={<button className="btn btn-primary" onClick={()=>setEditor({})}><Plus size={17}/> Add activity</button>}/>
  <div className="card card-pad" style={{marginBottom:18,display:'flex',alignItems:'center',justifyContent:'space-between',gap:10,flexWrap:'wrap'}}><div><div className="eyebrow">Daily plan</div><strong style={{fontFamily:'Nunito',fontSize:19}}>{formatDate(date+'T12:00:00',{weekday:'long',month:'long',day:'numeric'})}</strong></div><div style={{display:'flex',gap:8,alignItems:'center'}}><button className="btn btn-secondary" onClick={()=>setDate(dateKey(addDays(date+'T12:00:00',-1)))}>←</button><input aria-label="Choose date" className="field-control" type="date" value={date} onChange={e=>setDate(e.target.value)}/><button className="btn btn-secondary" onClick={()=>setDate(dateKey(addDays(date+'T12:00:00',1)))}>→</button><button className="btn btn-secondary" onClick={()=>setDate(dateKey())}>Today</button></div></div>
  <div className="filter-row"><label className="field-control" style={{display:'flex',alignItems:'center',gap:8,flex:1}}><Search size={16}/><input className="search-input" style={{border:0,outline:0,background:'transparent'}} aria-label="Search activities" placeholder="Search activities" value={search} onChange={e=>setSearch(e.target.value)}/></label><select className="field-control" aria-label="Filter by category" value={category} onChange={e=>setCategory(e.target.value)}><option>All categories</option>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select><select className="field-control" aria-label="Filter by status" value={status} onChange={e=>setStatusFilter(e.target.value)}><option>All statuses</option>{STATUSES.map(c=><option key={c}>{c}</option>)}</select></div>
  <ActivityList full activities={todays} onEdit={setEditor} onDelete={id=>{if(window.confirm('Delete this activity?'))remove(id);}} onDuplicate={duplicate} onStatus={(id,next)=>next==='Completed'?setCompletion(activities.find(a=>a.id===id)):setStatus(id,next)}/>
  {editor&&<ActivityForm initial={editor.id?editor:{date}} onClose={()=>setEditor(null)} onSave={onSave}/>}
  {completion&&<CompletionForm activity={completion} onClose={()=>setCompletion(null)} onSave={fields=>{setStatus(completion.id,'Completed',{actualDuration:Number(fields.actualDuration)||0,achievement:fields.achieved,completionReflection:fields});setCompletion(null);}}/>}
 </main>;
}

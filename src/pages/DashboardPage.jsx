import { useMemo,useState } from 'react';
import { ArrowRight,CheckCircle2,Clock3,ListTodo,Percent,Plus,Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader.jsx';
import ActivityForm from '../components/timeline/ActivityForm.jsx';
import ActivityList from '../components/timeline/ActivityList.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import { useDayBloomStore } from '../store/useDayBloomStore.js';
import { dateKey,formatDate } from '../utils/dateUtils.js';
import { dailyProgress } from '../utils/progressUtils.js';
import { validateActivity } from '../services/activityService.js';
import { formatTime } from '../utils/timeUtils.js';
const quotes=['Small steps every day add up to remarkable change.','You do not have to do it all. Just begin.','A little progress is still progress.'];
export default function DashboardPage(){
 const activities=useDayBloomStore(s=>s.activities),achievements=useDayBloomStore(s=>s.achievements),settings=useDayBloomStore(s=>s.settings),add=useDayBloomStore(s=>s.addActivity),setStatus=useDayBloomStore(s=>s.setStatus);
 const [editor,setEditor]=useState(false);const today=dateKey();const todayItems=useMemo(()=>activities.filter(a=>a.date===today).sort((a,b)=>a.startTime.localeCompare(b.startTime)),[activities,today]);const stats=dailyProgress(todayItems);const now=new Date();const upcoming=todayItems.filter(a=>a.status!=='Completed'&&a.startTime>now.toTimeString().slice(0,5));const latest=achievements.slice(0,3);
 const save=data=>{const error=validateActivity(data,activities);if(error)return error;add(data);return '';};
 return <main className="page"><div className="welcome-card card"><div className="eyebrow">{formatDate(new Date())}</div><h1 className="heading" style={{marginTop:8}}>Good {now.getHours()<12?'morning':now.getHours()<18?'afternoon':'evening'} 🌿</h1><p className="subheading">A new day is a fresh page. Let’s make yours meaningful.</p>{settings.showQuote&&<p className="quote">“{quotes[(new Date().getDate()+new Date().getMonth())%quotes.length]}”</p>}</div>
  <div className="stats-grid">{[[ListTodo,'Activities',stats.total,'planned today'],[CheckCircle2,'Completed',stats.completed,`${stats.pending} still to go`],[Clock3,'Focus time',`${Math.floor(stats.focusMinutes/60)}h ${stats.focusMinutes%60}m`,'recorded today'],[Percent,'Daily progress',`${stats.percent}%`,'of planned activities'],[Sparkles,'Achievements',achievements.filter(a=>a.date===today).length,'celebrated today']].map(([Icon,label,value,hint])=><div className="card stat-card" key={label}><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17}/></span></div><div className="stat-value">{value}</div><div className="stat-hint">{hint}</div></div>)}</div>
  <div className="content-grid"><section className="card card-pad"><div className="section-row"><h2 className="section-title">Today’s timeline</h2><Link className="text-link" to="/my-day">Full day <ArrowRight size={13}/></Link></div><ActivityList readOnly activities={todayItems.slice(0,4)}/></section>
   <div style={{display:'grid',gap:18,alignContent:'start'}}><section className="card card-pad"><div className="section-row"><h2 className="section-title">Coming up</h2><Link className="text-link" to="/my-day">View day <ArrowRight size={13}/></Link></div>{upcoming.length?upcoming.slice(0,4).map(a=><div key={a.id} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #eee9de'}}><span style={{fontWeight:600}}>{a.title}</span><span className="badge">{formatTime(a.startTime)}</span></div>):<div style={{color:'#788273',fontSize:12}}>You’re all caught up for now. Take a breath.</div>}</section>
    <section className="card card-pad"><div className="section-row"><h2 className="section-title">Recent wins</h2><Link className="text-link" to="/achievements">Journal <ArrowRight size={13}/></Link></div>{latest.length?latest.map(a=><div key={a.id} style={{padding:'8px 0',borderBottom:'1px solid #eee9de'}}><div style={{fontWeight:700}}>{a.title}</div><div className="activity-desc">{a.description||a.category}</div></div>):<div style={{color:'#788273',fontSize:12}}>Little wins deserve to be remembered.</div>}</section>
   </div></div>
  <div style={{marginTop:18,display:'flex',justifyContent:'end'}}><button className="btn btn-primary" onClick={()=>setEditor(true)}><Plus size={17}/> Plan something</button></div>
  {editor&&<ActivityForm onClose={()=>setEditor(false)} onSave={save}/>}
 </main>;
}

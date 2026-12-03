import { useState } from 'react';
import { Check, Copy, Pencil, Trash2, Circle, Play, CheckCircle2 } from 'lucide-react';
import EmptyState from '../ui/EmptyState.jsx';
import { formatTime } from '../../utils/timeUtils.js';
import { CATEGORY_COLORS } from '../../constants/categories.js';
export default function ActivityList({activities,onEdit,onDelete,onDuplicate,onStatus,full=false,readOnly=false}){
 if(!activities.length)return <EmptyState title="Your day is open" description="Add an activity and give your day a gentle shape."/>;
 return <div className={full?'day-timeline':''}>{activities.map(a=><div className={full?'day-item':'activity-row'} key={a.id}>
  <div className={full?'day-time':'activity-time'}>{formatTime(a.startTime)}{full&&<><br/><span style={{opacity:.7}}>{formatTime(a.endTime)}</span></>}</div><div className={full?'day-node':'timeline-dot'}><span/></div>
  <article className={full?`day-card card ${a.status==='Completed'?'completed':''} ${a.status==='In Progress'?'in-progress':''}`:''}>
   <div className="day-card-head"><div><div className="activity-title">{a.title}</div><div className="activity-desc">{a.description||a.category}</div></div>{!readOnly&&<div className="day-card-actions">
    {a.status!=='Completed'&&<button className="icon-btn" onClick={()=>onStatus(a.id,a.status==='In Progress'?'Completed':'In Progress')} aria-label={a.status==='In Progress'?'Complete activity':'Start activity'} title={a.status==='In Progress'?'Complete':'Start'}>{a.status==='In Progress'?<CheckCircle2 size={17}/>:<Play size={16}/>}</button>}
    {full&&<><button className="icon-btn" onClick={()=>onEdit(a)} aria-label={`Edit ${a.title}`}><Pencil size={16}/></button><button className="icon-btn" onClick={()=>onDuplicate(a.id)} aria-label={`Duplicate ${a.title}`}><Copy size={16}/></button><button className="icon-btn" onClick={()=>onDelete(a.id)} aria-label={`Delete ${a.title}`}><Trash2 size={16}/></button></>}
   </div>}</div><div className="day-card-meta"><span className={`badge ${a.status==='Completed'?'done':a.status==='In Progress'?'active':a.status==='Skipped'?'skipped':''}`}>{a.status}</span><span className="badge" style={{background:CATEGORY_COLORS[a.category]||'#ECEBE3',color:'#333D32'}}>{a.category}</span><span className={`badge ${a.priority.toLowerCase()}`}>{a.priority} priority</span></div>
   {a.achievement&&<div className="achievement-note"><strong>Today I did:</strong> {a.achievement}</div>}{full&&a.notes&&<div className="activity-desc" style={{marginTop:10}}>Note: {a.notes}</div>}
  </article></div>)}</div>;
}

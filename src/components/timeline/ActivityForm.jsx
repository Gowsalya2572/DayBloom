import { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import { CATEGORIES,PRIORITIES,STATUSES } from '../../constants/categories.js';
import { dateKey } from '../../utils/dateUtils.js';
export default function ActivityForm({initial,onClose,onSave}){
 const [form,setForm]=useState({title:'',description:'',category:'Personal',date:dateKey(),startTime:'09:00',endTime:'10:00',priority:'Medium',status:'Not Started',achievement:'',notes:'',actualDuration:0,...initial});const [error,setError]=useState('');
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=e=>{e.preventDefault();const issue=onSave(form);if(issue)setError(issue);else onClose();};
 return <Modal title={initial?'Edit activity':'Plan an activity'} onClose={onClose}><form onSubmit={submit}><div className="form-grid">
  <div className="form-field full"><label htmlFor="title">Activity</label><input id="title" name="title" value={form.title} onChange={change} placeholder="What would you like to work on?" required autoFocus/></div>
  <div className="form-field full"><label htmlFor="description">Description</label><textarea id="description" name="description" value={form.description} onChange={change} placeholder="A little context, if helpful"/></div>
  <div className="form-field"><label htmlFor="date">Date</label><input id="date" type="date" name="date" value={form.date} onChange={change} required/></div>
  <div className="form-field"><label htmlFor="category">Category</label><select id="category" name="category" value={form.category} onChange={change}>{CATEGORIES.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="form-field"><label htmlFor="startTime">Start time</label><input id="startTime" type="time" name="startTime" value={form.startTime} onChange={change} required/></div>
  <div className="form-field"><label htmlFor="endTime">End time</label><input id="endTime" type="time" name="endTime" value={form.endTime} onChange={change} required/></div>
  <div className="form-field"><label htmlFor="priority">Priority</label><select id="priority" name="priority" value={form.priority} onChange={change}>{PRIORITIES.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="form-field"><label htmlFor="status">Status</label><select id="status" name="status" value={form.status} onChange={change}>{STATUSES.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="form-field full"><label htmlFor="achievement">Achievement note</label><textarea id="achievement" name="achievement" value={form.achievement} onChange={change} placeholder="What did you accomplish?"/></div>
  <div className="form-field full"><label htmlFor="notes">Personal notes</label><textarea id="notes" name="notes" value={form.notes} onChange={change} placeholder="Anything you want to remember"/></div>
  {form.status==='Completed'&&<div className="form-field"><label htmlFor="actualDuration">Actual focus minutes</label><input id="actualDuration" type="number" min="0" name="actualDuration" value={form.actualDuration} onChange={change}/></div>}
  {error&&<div className="form-field full" role="alert" style={{color:'#a65e46'}}>{error}</div>}
 </div><div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">Save activity</button></div></form></Modal>;
}

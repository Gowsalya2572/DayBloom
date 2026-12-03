import { create } from 'zustand';
import { loadState,persistState } from '../services/storageService.js';
import { normalizeActivity } from '../services/activityService.js';
const initial=loadState();
export const useDayBloomStore=create((set,get)=>({ ...initial,
  addActivity:(data)=>{const activity=normalizeActivity(data);set(s=>({activities:[...s.activities,activity]}));return activity;},
  updateActivity:(id,data)=>set(s=>({activities:s.activities.map(a=>a.id===id?normalizeActivity(data,a):a)})),
  deleteActivity:id=>set(s=>({activities:s.activities.filter(a=>a.id!==id)})),
  duplicateActivity:id=>{const source=get().activities.find(a=>a.id===id);if(!source)return;const copy={...source,id:crypto.randomUUID(),title:`${source.title} (copy)`,status:'Not Started',createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};set(s=>({activities:[...s.activities,copy]}));},
  setStatus:(id,status,fields={})=>set(s=>({activities:s.activities.map(a=>a.id===id?{...a,...fields,status,updatedAt:new Date().toISOString()}:a)})),
  addAchievement:data=>set(s=>({achievements:[{...data,id:crypto.randomUUID(),createdAt:new Date().toISOString()},...s.achievements]})),
  updateAchievement:(id,data)=>set(s=>({achievements:s.achievements.map(a=>a.id===id?{...a,...data}:a)})),
  deleteAchievement:id=>set(s=>({achievements:s.achievements.filter(a=>a.id!==id)})),
  saveReflection:(date,data)=>set(s=>({reflections:{...s.reflections,[date]:data}})),
  updateSettings:data=>set(s=>({settings:{...s.settings,...data}})),
  replaceAll:data=>set({activities:data.activities,achievements:data.achievements,reflections:data.reflections,settings:{dailyGoal:5,weeklyGoal:25,weekStartsOn:1,showQuote:true,notifications:false,...data.settings}}),
  reset:()=>set({activities:[],achievements:[],reflections:{},settings:{dailyGoal:5,weeklyGoal:25,weekStartsOn:1,showQuote:true,notifications:false}}),
}));
useDayBloomStore.subscribe(state=>persistState(state));

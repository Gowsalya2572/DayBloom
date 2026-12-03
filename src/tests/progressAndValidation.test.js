import { describe,expect,it } from 'vitest';
import { dailyProgress } from '../utils/progressUtils.js';
import { validateActivity } from '../services/activityService.js';
import { validateBackup } from '../services/backupService.js';
import { buildWeeklyProgress } from '../services/progressService.js';

describe('daily progress',()=>{
 it('calculates planned, completed, skipped and focus without counting skipped as done',()=>{
  expect(dailyProgress([{status:'Completed',actualDuration:45},{status:'Not Started'},{status:'Skipped'}])).toEqual({total:3,planned:2,completed:1,pending:1,skipped:1,percent:50,focusMinutes:45,achievements:0});
 });
 it('returns zero safely when there are no activities',()=>expect(dailyProgress([]).percent).toBe(0));
});

it('groups weekly activities by their own dates from Monday through Sunday',()=>{
 const week=buildWeeklyProgress([{date:'2026-11-30',status:'Completed',actualDuration:20},{date:'2026-12-06',status:'Not Started'}],new Date(2026,11,2),1);
 expect(week).toHaveLength(7);
 expect(week[0].key).toBe('2026-11-30');
 expect(week[0].completed).toBe(1);
 expect(week[6].key).toBe('2026-12-06');
 expect(week[6].pending).toBe(1);
});

describe('activity validation',()=>{
 const base={id:'one',title:'Focus',date:'2026-12-02',startTime:'09:00',endTime:'10:00'};
 it('rejects invalid time ranges',()=>expect(validateActivity({...base,endTime:'09:00'},[])).toMatch(/after start/));
 it('prevents overlapping activities on the same day',()=>expect(validateActivity({...base,id:'two',startTime:'09:30',endTime:'10:30'},[base])).toMatch(/overlaps/));
 it('allows adjacent activities and overlaps on other days',()=>{
  expect(validateActivity({...base,id:'two',startTime:'10:00',endTime:'11:00'},[base])).toBe('');
  expect(validateActivity({...base,id:'two',date:'2026-12-03'},[base])).toBe('');
 });
});

describe('backup validation',()=>{
 it('accepts a complete backup and rejects malformed records',()=>{
  const valid={activities:[{id:'a',title:'Read',date:'2026-12-02',startTime:'09:00',endTime:'10:00'}],achievements:[{id:'b',title:'Win',date:'2026-12-02'}],reflections:{},settings:{}};
  expect(validateBackup(valid)).toBe(true);
  expect(validateBackup({...valid,activities:[{title:'missing fields'}]})).toBe(false);
 });
});

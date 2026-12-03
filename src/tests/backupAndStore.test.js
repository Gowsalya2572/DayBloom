import { afterEach,expect,it } from 'vitest';
import { useDayBloomStore } from '../store/useDayBloomStore.js';
import { readJSON,STORAGE_KEYS } from '../services/storageService.js';
import { applyBackup,exportData,validateBackup } from '../services/backupService.js';

afterEach(()=>useDayBloomStore.getState().reset());
it('persists activity, achievement and reflection changes in localStorage',()=>{
 const store=useDayBloomStore.getState();store.reset();
 store.addActivity({title:'Read',date:'2026-12-02',startTime:'09:00',endTime:'09:30',category:'Personal',status:'Not Started',priority:'Low'});
 store.addAchievement({title:'Finished a chapter',date:'2026-12-02',category:'Personal'});
 store.saveReflection('2026-12-02',{wentWell:'I made time.'});
 expect(readJSON(STORAGE_KEYS.activities,[])).toHaveLength(1);
 expect(readJSON(STORAGE_KEYS.achievements,[])[0].title).toBe('Finished a chapter');
 expect(readJSON(STORAGE_KEYS.reflections,{} )['2026-12-02'].wentWell).toBe('I made time.');
});
it('edits, completes and deletes activities without making duplicate records',()=>{
 const store=useDayBloomStore.getState();store.reset();
 const activity=store.addActivity({title:'Draft plan',date:'2026-12-02',startTime:'09:00',endTime:'09:30',category:'Personal',status:'Not Started',priority:'Low'});
 store.updateActivity(activity.id,{...activity,title:'Final plan'});
 store.setStatus(activity.id,'Completed',{actualDuration:25,achievement:'Finished the plan'});
 expect(useDayBloomStore.getState().activities).toHaveLength(1);
 expect(useDayBloomStore.getState().activities[0]).toMatchObject({title:'Final plan',status:'Completed',actualDuration:25});
 store.deleteActivity(activity.id);
 expect(useDayBloomStore.getState().activities).toHaveLength(0);
});
it('creates and edits achievements and keeps reflections under their date',()=>{
 const store=useDayBloomStore.getState();store.reset();
 store.addAchievement({title:'One small win',date:'2026-12-01',category:'React'});
 const achievement=useDayBloomStore.getState().achievements[0];
 store.updateAchievement(achievement.id,{title:'A meaningful win'});
 store.saveReflection('2026-12-01',{wentWell:'I practiced.',tomorrow:'Build a component.'});
 store.saveReflection('2026-12-02',{learned:'Keep going.'});
 expect(useDayBloomStore.getState().achievements[0].title).toBe('A meaningful win');
 expect(useDayBloomStore.getState().reflections).toEqual({'2026-12-01':{wentWell:'I practiced.',tomorrow:'Build a component.'},'2026-12-02':{learned:'Keep going.'}});
 store.deleteAchievement(achievement.id);
 expect(useDayBloomStore.getState().achievements).toHaveLength(0);
});
it('exports and restores a valid backup while rejecting invalid data',()=>{
 const backup=exportData({activities:[],achievements:[],reflections:{},settings:{dailyGoal:5}});
 expect(validateBackup(backup)).toBe(true);
 applyBackup(backup);
 expect(readJSON(STORAGE_KEYS.settings,{}).dailyGoal).toBe(5);
 expect(()=>applyBackup({activities:[],achievements:[]})).toThrow(/valid DayBloom backup/);
});

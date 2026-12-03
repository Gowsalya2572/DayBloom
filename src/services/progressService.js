import { addDays,dateKey,startOfWeek } from '../utils/dateUtils.js';
import { dailyProgress } from '../utils/progressUtils.js';
export const buildWeeklyProgress=(activities,referenceDate=new Date(),weekStartsOn=1)=>{const start=startOfWeek(referenceDate,weekStartsOn);return Array.from({length:7},(_,index)=>{const day=addDays(start,index),key=dateKey(day),items=activities.filter(activity=>activity.date===key);return {day,key,items,...dailyProgress(items)};});};

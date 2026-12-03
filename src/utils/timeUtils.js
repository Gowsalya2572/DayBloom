export const timeToMinutes = value => { const [h,m]=String(value||'').split(':').map(Number); return h*60+m; };
export const formatTime = value => { if(!value)return ''; const [h,m]=value.split(':').map(Number); return new Date(2000,0,1,h,m).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}); };
export const overlaps = (a,b) => a.date===b.date && a.id!==b.id && timeToMinutes(a.startTime)<timeToMinutes(b.endTime) && timeToMinutes(b.startTime)<timeToMinutes(a.endTime);

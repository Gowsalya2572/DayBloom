export const dateKey = (date = new Date()) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
};
export const fromDateKey = key => { const [y,m,d]=key.split('-').map(Number); return new Date(y,m-1,d); };
export const formatDate = (date, options={weekday:'long',month:'long',day:'numeric',year:'numeric'}) => new Intl.DateTimeFormat(undefined,options).format(new Date(date));
export const startOfWeek = (date, weekStartsOn=1) => { const d=new Date(date); d.setHours(0,0,0,0); d.setDate(d.getDate()-((d.getDay()-weekStartsOn+7)%7)); return d; };
export const addDays = (date,n) => { const d=new Date(date); d.setDate(d.getDate()+n); return d; };

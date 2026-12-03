import { Sprout } from 'lucide-react';
export default function EmptyState({title='A fresh start',description='Nothing here just yet. Add a little something to get growing.'}){return <div className="empty"><Sprout className="empty-icon" size={30}/><strong style={{display:'block',color:'#526B52'}}>{title}</strong><span style={{display:'block',marginTop:5,fontSize:12}}>{description}</span></div>}

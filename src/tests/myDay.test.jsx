import { afterEach,expect,it } from 'vitest';
import { cleanup,fireEvent,render,screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import MyDayPage from '../pages/MyDayPage.jsx';
import { useDayBloomStore } from '../store/useDayBloomStore.js';

afterEach(()=>{cleanup();useDayBloomStore.getState().reset();});
it('shows a useful empty state and adds a planned activity',async()=>{
 useDayBloomStore.getState().reset();
 render(<BrowserRouter><MyDayPage/></BrowserRouter>);
 expect(screen.getByText('Your day is open')).toBeInTheDocument();
 fireEvent.click(screen.getByRole('button',{name:/add activity/i}));
 fireEvent.change(screen.getByLabelText('Activity'),{target:{value:'Morning reading'}});
 fireEvent.click(screen.getByRole('button',{name:/save activity/i}));
 expect(await screen.findByText('Morning reading')).toBeInTheDocument();
});
it('keeps the editor open and explains when a time overlaps',()=>{
 useDayBloomStore.getState().reset();
 useDayBloomStore.getState().addActivity({title:'Existing',date:'2026-12-02',startTime:'09:00',endTime:'10:00',category:'Personal',priority:'Medium',status:'Not Started'});
 render(<BrowserRouter><MyDayPage/></BrowserRouter>);
 fireEvent.click(screen.getByRole('button',{name:/add activity/i}));
 fireEvent.change(screen.getByLabelText('Activity'),{target:{value:'Overlapping'}});
 fireEvent.change(screen.getByLabelText('Date'),{target:{value:'2026-12-02'}});
 fireEvent.change(screen.getByLabelText('Start time'),{target:{value:'09:30'}});
 fireEvent.change(screen.getByLabelText('End time'),{target:{value:'10:30'}});
 fireEvent.click(screen.getByRole('button',{name:/save activity/i}));
 expect(screen.getByRole('alert')).toHaveTextContent(/overlaps another activity/i);
 expect(useDayBloomStore.getState().activities).toHaveLength(1);
});

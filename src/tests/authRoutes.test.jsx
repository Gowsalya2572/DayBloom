import { afterEach,expect,it } from 'vitest';
import { cleanup,fireEvent,render,screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../routes/AppRoutes.jsx';
import { useAuthStore } from '../features/auth/store/authStore.js';
afterEach(()=>{cleanup();localStorage.clear();sessionStorage.clear();useAuthStore.setState({user:null,isAuthenticated:false});});
it('renders the public landing page and its feature links',()=>{
 render(<MemoryRouter initialEntries={['/']}><AppRoutes/></MemoryRouter>);
 expect(screen.getByRole('heading',{name:/grow a little every day/i})).toBeInTheDocument();
 expect(screen.getByRole('heading',{name:/daily timeline/i})).toBeInTheDocument();
});
it('redirects a signed-out visitor from dashboard routes to sign in',()=>{
 render(<MemoryRouter initialEntries={['/dashboard']}><AppRoutes/></MemoryRouter>);
 expect(screen.getByRole('heading',{name:/welcome back/i})).toBeInTheDocument();
});
it('redirects authenticated visitors away from sign-up and sign-in',()=>{
 useAuthStore.setState({user:{id:'u1',name:'Bloom',email:'bloom@example.com'},isAuthenticated:true});
 render(<MemoryRouter initialEntries={['/signin']}><AppRoutes/></MemoryRouter>);
 expect(screen.getByRole('heading',{name:/good morning|good afternoon|good evening/i})).toBeInTheDocument();
});
it('logs an authenticated user out and returns them to sign in',()=>{
 useAuthStore.setState({user:{id:'u1',name:'Bloom',email:'bloom@example.com'},isAuthenticated:true});
 render(<MemoryRouter initialEntries={['/dashboard']}><AppRoutes/></MemoryRouter>);
 fireEvent.click(screen.getAllByRole('button',{name:/sign out/i})[0]);
 expect(screen.getByRole('heading',{name:/welcome back/i})).toBeInTheDocument();
 expect(useAuthStore.getState().isAuthenticated).toBe(false);
});

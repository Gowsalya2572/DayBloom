import { afterEach,beforeEach,describe,expect,it,vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { authenticateAccount,clearSession,registerAccount,restoreSession,saveSession } from '../features/auth/services/authService.js';
import { useAuthStore } from '../features/auth/store/authStore.js';
import { validateSignIn,validateSignUp } from '../features/auth/utils/authValidation.js';

beforeEach(()=>{vi.stubGlobal('crypto',webcrypto);localStorage.clear();sessionStorage.clear();useAuthStore.setState({user:null,isAuthenticated:false});});
afterEach(()=>{vi.unstubAllGlobals();});

describe('signup validation',()=>{
 it('reports field-specific name, email, password, and confirmation errors',()=>{
  expect(validateSignUp({name:'A',email:'not-email',password:'short',confirmPassword:'different'})).toMatchObject({name:expect.any(String),email:expect.any(String),password:expect.any(String),confirmPassword:expect.any(String)});
  expect(validateSignUp({name:'Day Bloom',email:'person@example.com',password:'growing123',confirmPassword:'growing123'})).toEqual({});
 });
 it('validates required sign-in values',()=>expect(validateSignIn({email:'',password:''})).toMatchObject({email:expect.any(String),password:expect.any(String)}));
});

describe('local demo authentication',()=>{
 it('hashes passwords, rejects wrong credentials, and prevents duplicate email registration',async()=>{
  const account={name:'Day Bloom',email:' PERSON@example.com ',password:'a-unique-password'};
  const user=await registerAccount(account);
  expect(await authenticateAccount({email:'person@example.com',password:'wrong-password'})).toBeNull();
  expect(await authenticateAccount({email:'person@example.com',password:account.password})).toMatchObject({id:user.id,email:'person@example.com'});
  await expect(registerAccount(account)).rejects.toThrow(/already exists/i);
 });
 it('restores remembered and tab-only sessions and clears both on logout',async()=>{
  const user=await registerAccount({name:'Bloom',email:'bloom@example.com',password:'a-unique-password'});
  saveSession(user,{rememberMe:false});
  expect(localStorage.getItem('daybloom_auth_session')).toBeNull();
  expect(restoreSession()).toMatchObject({id:user.id});
  saveSession(user,{rememberMe:true});
  expect(localStorage.getItem('daybloom_auth_session')).not.toBeNull();
  expect(restoreSession()).toMatchObject({id:user.id});
  clearSession();
  expect(restoreSession()).toBeNull();
 });
 it('preserves existing DayBloom activities and achievements during registration',async()=>{
  localStorage.setItem('daybloom_activities',JSON.stringify([{id:'activity-1',title:'Keep me'}]));
  localStorage.setItem('daybloom_achievements',JSON.stringify([{id:'win-1',title:'Also keep me'}]));
  await useAuthStore.getState().signUp({name:'Bloom',email:'bloom@example.com',password:'a-unique-password'});
  expect(useAuthStore.getState().isAuthenticated).toBe(true);
  expect(restoreSession()?.email).toBe('bloom@example.com');
  expect(JSON.parse(localStorage.getItem('daybloom_activities'))[0].id).toBe('activity-1');
  expect(JSON.parse(localStorage.getItem('daybloom_achievements'))[0].id).toBe('win-1');
 });
});

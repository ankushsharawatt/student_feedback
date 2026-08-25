'use client';
import React,{createContext,useContext,useEffect,useState} from 'react';
import {Role,User} from './types';
import {store} from './store';
type Ctx={user:User|null;login:(role:Role)=>void;logout:()=>void;switchRole:(role:Role)=>void;reset:()=>Promise<void>};
const Auth=createContext<Ctx|null>(null);
export function AuthProvider({children}:{children:React.ReactNode}){const [user,setUser]=useState<User|null>(null);useEffect(()=>{const saved=localStorage.getItem('sfs-role');if(saved){store.get().then(d=>setUser(d.users.find(u=>u.role===saved)||null))}},[]);const login=(role:Role)=>store.get().then(d=>{const u=d.users.find(x=>x.role===role)!;setUser(u);localStorage.setItem('sfs-role',role)});const logout=()=>{setUser(null);localStorage.removeItem('sfs-role')};const switchRole=(role:Role)=>login(role);const reset=async()=>{await store.reset();localStorage.removeItem('sfs-data-version');window.location.reload()};return <Auth.Provider value={{user,login,logout,switchRole,reset}}>{children}</Auth.Provider>}
export const useAuth=()=>{const c=useContext(Auth);if(!c)throw new Error('AuthProvider missing');return c};

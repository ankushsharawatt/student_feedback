'use client';
import {useAuth} from '../lib/auth-context';
import {Role} from '../lib/types';
export default function RouteGuard({role,children}:{role:Role;children:React.ReactNode}){const {user}=useAuth();if(!user)return <div className="min-h-screen grid place-items-center">Loading…</div>;if(user.role!==role)return <div className="min-h-screen grid place-items-center p-6"><div className="card p-8 text-center"><h2 className="text-xl font-bold">Access denied</h2><p className="text-slate-500 mt-2">Switch to the {role} demo role from the top navigation.</p></div></div>;return <>{children}</>}

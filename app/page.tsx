'use client';
import {useState} from 'react';
import {ArrowRight,BookOpenCheck,BriefcaseBusiness,GraduationCap,LockKeyhole,ShieldCheck,UserRound} from 'lucide-react';
import StudentPanel from '../components/StudentPanel';
import TeacherPanel from '../components/TeacherPanel';
import AdminPanel from '../components/AdminPanel';
import Shell from '../components/Shell';
import {useAuth} from '../lib/auth-context';
import {DEMO_ACCOUNTS} from '../lib/store';
import {Role} from '../lib/types';

const demoRoles: Role[] = ['student', 'teacher', 'admin'];

export default function Home(){
  const {user,login,loginWithCredentials,signup}=useAuth();
  const [mode,setMode]=useState<'login'|'signup'>('login');
  const [loginForm,setLoginForm]=useState({email:'',password:''});
  const [signupForm,setSignupForm]=useState({name:'',email:'',password:'',role:'student' as Role,department:''});
  const [error,setError]=useState('');
  const [isBusy,setIsBusy]=useState(false);

  if(user) return <Shell><Dashboard role={user.role}/></Shell>;

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      await loginWithCredentials(loginForm.email, loginForm.password);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed. Please try again.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setIsBusy(true);
    try {
      await signup({
        name: signupForm.name,
        email: signupForm.email,
        password: signupForm.password,
        role: signupForm.role,
        department: signupForm.department,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Account creation failed.');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
            <LockKeyhole size={28} />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">CampusVoice</h1>
          <p className="mt-3 text-lg text-slate-600">Secure login for students, teachers, and administrators.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="card p-6 md:p-8">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">Welcome</p>
                  <h2 className="mt-1 text-2xl font-bold text-slate-900">Access your account</h2>
                </div>
                <div className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">Demo + New account</div>
              </div>

              <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
                <button type="button" onClick={()=>setMode('login')} className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition ${mode==='login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`} >Login</button>
                <button type="button" onClick={()=>setMode('signup')} className={`flex-1 rounded-lg px-4 py-2 text-sm font-semibold transition ${mode==='signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`} >Sign up</button>
              </div>

              {error ? <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div> : null}

              {mode === 'login' ? (
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                    <input value={loginForm.email} onChange={(e)=>setLoginForm({...loginForm,email:e.target.value})} type="email" placeholder="you@college.edu" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                    <input value={loginForm.password} onChange={(e)=>setLoginForm({...loginForm,password:e.target.value})} type="password" placeholder="Enter your password" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
                  </div>
                  <button type="submit" disabled={isBusy} className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">{isBusy ? 'Signing in...' : 'Login to CampusVoice'}</button>
                </form>
              ) : (
                <form onSubmit={handleSignup} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                    <input value={signupForm.name} onChange={(e)=>setSignupForm({...signupForm,name:e.target.value})} type="text" placeholder="Aisha Patel" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Email address</label>
                    <input value={signupForm.email} onChange={(e)=>setSignupForm({...signupForm,email:e.target.value})} type="email" placeholder="aisha@college.edu" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                      <input value={signupForm.password} onChange={(e)=>setSignupForm({...signupForm,password:e.target.value})} type="password" placeholder="Create a password" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-slate-700">Role</label>
                      <select value={signupForm.role} onChange={(e)=>setSignupForm({...signupForm,role:e.target.value as Role})} className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required>
                        {demoRoles.map((role)=><option key={role} value={role}>{role.charAt(0).toUpperCase()+role.slice(1)}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">Department</label>
                    <input value={signupForm.department} onChange={(e)=>setSignupForm({...signupForm,department:e.target.value})} type="text" placeholder="Computer Science" className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
                  </div>
                  <button type="submit" disabled={isBusy} className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">{isBusy ? 'Creating account...' : 'Create account'}</button>
                </form>
              )}
            </div>

            <div className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-slate-100 p-2 text-blue-600"><BookOpenCheck size={18} /></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Demo access</h3>
                  <p className="text-sm text-slate-500">Fast access for preset student, teacher, and admin roles.</p>
                </div>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {demoRoles.map((role)=><button key={role} type="button" onClick={async()=>{setError('');try{await login(role)}catch(e){setError(e instanceof Error ? e.message : 'Unable to sign in with demo account.');}}} className="group rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white">
                  <div className="mb-3 inline-flex rounded-xl bg-blue-50 p-2 text-blue-600">{role==='student' ? <GraduationCap size={18} /> : role==='teacher' ? <UserRound size={18} /> : <ShieldCheck size={18} />}</div>
                  <div className="text-xs uppercase tracking-[0.16em] text-slate-500">Demo login</div>
                  <h4 className="mt-2 text-2xl font-bold capitalize text-slate-900">{role}</h4>
                  <p className="mt-2 text-sm text-slate-500">{DEMO_ACCOUNTS[role].email}</p>
                  <div className="mt-4 flex items-center gap-2 font-semibold text-blue-600">Continue <ArrowRight size={16} className="group-hover:translate-x-1 transition" /></div>
                </button>)}
              </div>
            </div>
          </div>

          <div className="card p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-slate-100 p-2 text-blue-600"><BriefcaseBusiness size={18} /></div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Demo credentials</h3>
                <p className="text-sm text-slate-500">Use these credentials to test the app quickly.</p>
              </div>
            </div>
            <div className="space-y-4">
              {demoRoles.map((role)=><div key={role} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">{role}</p>
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-medium text-slate-700 capitalize">{role}</span>
                </div>
                <div className="mt-3 space-y-1 text-sm text-slate-600">
                  <p><span className="font-medium text-slate-700">Email:</span> {DEMO_ACCOUNTS[role].email}</p>
                  <p><span className="font-medium text-slate-700">Password:</span> {DEMO_ACCOUNTS[role].password}</p>
                </div>
              </div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Dashboard({role}:{role:Role}){if(role==='student')return <Student/>;if(role==='teacher')return <Teacher/>;return <Admin/>}
function Student(){return <StudentPanel/>}
function Teacher(){return <TeacherPanel/>}
function Admin(){return <AdminPanel/>}

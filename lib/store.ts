import {Eligibility,Question,Role,StoreData,Submission,Subject,User} from './types';

export const DEMO_ACCOUNTS: Record<Role,{name:string;email:string;password:string;department:string}>={
 student:{name:'Student Demo',email:'student@campusvoice.edu',password:'student123',department:'Computer Science'},
 teacher:{name:'Teacher Demo',email:'teacher@campusvoice.edu',password:'teacher123',department:'Computer Science'},
 admin:{name:'Admin Demo',email:'admin@campusvoice.edu',password:'admin123',department:'Administration'}
};

const seed:StoreData={
 users:[
  {id:'a1',name:'Admin User',email:'admin@college.edu',role:'admin',password:'admin123'},
  {id:'t1',name:'Dr. Meera Sharma',email:'meera@college.edu',role:'teacher',department:'Computer Science',password:'teacher123'},
  {id:'t2',name:'Prof. Rahul Verma',email:'rahul@college.edu',role:'teacher',department:'Computer Science',password:'teacher123'},
  {id:'t3',name:'Dr. Neha Gupta',email:'neha@college.edu',role:'teacher',department:'Mathematics',password:'teacher123'},
  {id:'s1',name:'Aarav Singh',email:'aarav@student.edu',role:'student',department:'Computer Science',enrolledSubjectIds:['sub1','sub2','sub3'],password:'student123'},
  {id:'s2',name:'Isha Kapoor',email:'isha@student.edu',role:'student',department:'Computer Science',enrolledSubjectIds:['sub1','sub2'],password:'student123'},
  {id:'s3',name:'Kabir Malik',email:'kabir@student.edu',role:'student',department:'Computer Science',enrolledSubjectIds:['sub1','sub4'],password:'student123'},
  {id:'s4',name:'Riya Jain',email:'riya@student.edu',role:'student',department:'Mathematics',enrolledSubjectIds:['sub4'],password:'student123'},
  {id:'s5',name:'Dev Sharma',email:'dev@student.edu',role:'student',department:'Mathematics',enrolledSubjectIds:['sub4'],password:'student123'},
  {id:'demo-student',name:DEMO_ACCOUNTS.student.name,email:DEMO_ACCOUNTS.student.email,role:'student',department:DEMO_ACCOUNTS.student.department,password:DEMO_ACCOUNTS.student.password},
  {id:'demo-teacher',name:DEMO_ACCOUNTS.teacher.name,email:DEMO_ACCOUNTS.teacher.email,role:'teacher',department:DEMO_ACCOUNTS.teacher.department,password:DEMO_ACCOUNTS.teacher.password},
  {id:'demo-admin',name:DEMO_ACCOUNTS.admin.name,email:DEMO_ACCOUNTS.admin.email,role:'admin',department:DEMO_ACCOUNTS.admin.department,password:DEMO_ACCOUNTS.admin.password}
 ],
 subjects:[
  {id:'sub1',code:'CSE101',name:'Introduction to Programming',department:'Computer Science',teacherId:'t1',semester:'Semester 1'},
  {id:'sub2',code:'CSE201',name:'Data Structures',department:'Computer Science',teacherId:'t2',semester:'Semester 2'},
  {id:'sub3',code:'CSE205',name:'Web Development',department:'Computer Science',teacherId:'t1',semester:'Semester 2'},
  {id:'sub4',code:'MAT101',name:'Engineering Mathematics',department:'Mathematics',teacherId:'t3',semester:'Semester 1'}
 ],
 questions:[
  {id:'q1',text:'The instructor explained concepts clearly.',type:'rating',active:true,required:true,order:1},
  {id:'q2',text:'The course content was well organized.',type:'rating',active:true,required:true,order:2},
  {id:'q3',text:'The pace of the course was appropriate.',type:'rating',active:true,required:true,order:3},
  {id:'q4',text:'The instructor encouraged questions and discussion.',type:'rating',active:true,required:true,order:4},
  {id:'q5',text:'What is one thing that could improve this course?',type:'text',active:true,required:false,order:5}
 ],submissions:[],eligibility:[
  {studentId:'s1',subjectId:'sub1',eligible:true,submitted:false},{studentId:'s1',subjectId:'sub2',eligible:true,submitted:false},{studentId:'s1',subjectId:'sub3',eligible:true,submitted:false},
  {studentId:'s2',subjectId:'sub1',eligible:true,submitted:false},{studentId:'s2',subjectId:'sub2',eligible:true,submitted:false},{studentId:'s3',subjectId:'sub1',eligible:true,submitted:false},{studentId:'s3',subjectId:'sub4',eligible:true,submitted:false},{studentId:'s4',subjectId:'sub4',eligible:true,submitted:false},{studentId:'s5',subjectId:'sub4',eligible:true,submitted:false}
 ]
};
const clone=<T,>(x:T):T=>JSON.parse(JSON.stringify(x));
let data=clone(seed);
const KEY='campusvoice-store-v1';
if(typeof window!=='undefined'){try{const saved=window.localStorage.getItem(KEY);if(saved)data=JSON.parse(saved)}catch{} }
const persist=()=>{if(typeof window!=='undefined')window.localStorage.setItem(KEY,JSON.stringify(data))};
const delay=()=>new Promise(r=>setTimeout(r,80));
export const store={
 async get(){await delay();return clone(data)},
 async reset(){data=clone(seed);persist();await delay();return clone(data)},
 async addUser(user:User){
   if(data.users.some(x=>x.email.toLowerCase()===user.email.toLowerCase())) throw new Error('A user with this email already exists.');
   data.users.push(user);persist();await delay();return clone(user)
 },
 async addSubject(s:Subject){data.subjects.push(s);persist();await delay();return clone(s)},
 async updateSubject(s:Subject){data.subjects=data.subjects.map(x=>x.id===s.id?s:x);persist();await delay();return clone(s)},
 async addQuestion(q:Question){data.questions.push(q);persist();await delay();return clone(q)},
 async updateQuestion(q:Question){data.questions=data.questions.map(x=>x.id===q.id?q:x);persist();await delay();return clone(q)},
 async submit(s:Submission){const e=data.eligibility.find(x=>x.studentId===s.id.split(':')[0]&&x.subjectId===s.subjectId);if(!e||!e.eligible||e.submitted)throw new Error('Feedback already submitted or not eligible');data.submissions.push(s);e.submitted=true;persist();await delay();return clone(s)}
};
export const seedData=seed;

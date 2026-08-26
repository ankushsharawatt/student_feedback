export type Role='student'|'teacher'|'admin';
export interface User{id:string;name:string;email:string;role:Role;department?:string;enrolledSubjectIds?:string[];password?:string}
export interface Subject{id:string;code:string;name:string;department:string;teacherId?:string;semester:string}
export interface Question{id:string;text:string;type:'rating'|'text';active:boolean;required:boolean;order:number}
export interface Submission{id:string;subjectId:string;teacherId:string;answers:Record<string,number|string>;createdAt:string}
export interface Eligibility{studentId:string;subjectId:string;eligible:boolean;submitted:boolean}
export interface StoreData{users:User[];subjects:Subject[];questions:Question[];submissions:Submission[];eligibility:Eligibility[]}

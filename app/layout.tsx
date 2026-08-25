import './globals.css';import {AuthProvider} from '../lib/auth-context';
export const metadata={title:'CampusVoice — Student Feedback System',description:'College student feedback GUI prototype'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><AuthProvider>{children}</AuthProvider></body></html>}

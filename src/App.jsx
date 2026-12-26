import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; import Background from './components/Background'; import Home from './pages/Home';
import { About, Skills, Projects, Experience, Contact } from './pages/Sections';
import AdminLogin from './pages/AdminLogin'; import AdminDashboard from './pages/AdminDashboard'; import BrusWidget from './components/brus/BrusWidget';
import { ArrowUp } from 'lucide-react';
function Portfolio(){return <><Background/><Navbar/><main><Home/><About/><Skills/><Projects/><Experience/><Contact/></main><footer><a className="brand" href="#home"><span>SEKH <b>SAHIL</b></span></a><p>Designed with curiosity. Built with code.</p><span>© {new Date().getFullYear()} Sekh Sahil</span><a className="back-top" href="#home" aria-label="Back to top"><ArrowUp/></a></footer><BrusWidget/></>}
export default function App(){return <Routes><Route path="/" element={<Portfolio/>}/><Route path="/admin" element={<AdminLogin/>}/><Route path="/admin/dashboard" element={<AdminDashboard/>}/><Route path="*" element={<Portfolio/>}/></Routes>}

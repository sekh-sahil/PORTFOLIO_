import { useState } from 'react';
import { Code2, Download, Menu, X, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
const links = ['Home','About','Skills','Projects','Experience','Contact'];
export default function Navbar(){
 const [active,setActive]=useState('Home'); const [open,setOpen]=useState(false); const [light,setLight]=useState(false);
 const go=(name)=>{setActive(name);setOpen(false);document.getElementById(name.toLowerCase())?.scrollIntoView({behavior:'smooth'});};
 return <header className="nav-wrap"><a className="brand" href="#home" onClick={()=>go('Home')}><Code2 size={27}/><span>SEKH <b>SAHIL</b></span></a>
  <nav className={open?'nav-links show':'nav-links'}>{links.map(n=><button key={n} className={active===n?'active':''} onClick={()=>go(n)}>{n}</button>)}</nav>
  <div className="nav-actions"><button className="theme-btn" aria-label="Toggle theme" onClick={()=>{setLight(!light);document.body.classList.toggle('soft-mode')}}>{light?<Sun size={17}/>:<Moon size={17}/>}</button><a className="resume-btn" href="/Sekh-Sahil-Resume.pdf" download><Download size={16}/> Resume</a><button className="menu-btn" aria-label="Toggle navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 </header>
}

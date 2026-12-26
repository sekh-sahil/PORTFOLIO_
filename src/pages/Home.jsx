import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, CalendarDays, Code2, Github, Linkedin, Youtube, Twitter, Bot, Braces, Database, Cpu, Sparkles, BriefcaseBusiness } from 'lucide-react';
import { profile } from '../data/portfolio';
const socials=[['GitHub',Github,profile.github],['LinkedIn',Linkedin,profile.linkedin],['YouTube',Youtube,profile.youtube],['X',Twitter,profile.x]];
export default function Home(){
 const scroll=(id)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
 return <section className="hero section-shell" id="home"><div className="hero-copy">
  <motion.div className="availability" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.2}}><i/> {profile.availability}<span className="signal-bars"><b/><b/><b/></span></motion.div>
  <motion.p className="hello" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}}>Hello, I'm</motion.p>
  <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.4}}>SEKH <span>SAHIL</span></motion.h1>
  <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55}}>Aspiring Web Developer <i/> <strong>AI &amp; LLM Enthusiast</strong></motion.h2>
  <motion.p className="intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.65}}>{profile.intro}</motion.p>
  <motion.div className="hero-ctas" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.8}}><button className="btn-primary" onClick={()=>scroll('projects')}><Code2 size={18}/> View My Projects <ArrowRight size={18}/></button><button className="btn-outline" onClick={()=>scroll('contact')}><CalendarDays size={17}/> Contact Me</button></motion.div>
  <div className="socials">{socials.map(([name,Icon,url])=><a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon size={19}/></a>)}</div>
 </div>
 <div className="hero-art"><div className="art-glow"/><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
  <motion.div className="portrait-frame" initial={{opacity:0,scale:.88}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.35}}><img src="/images/profile.jpg" alt="Sekh Sahil"/></motion.div>
  <motion.div className="tech-float react-float" animate={{y:[0,-10,0]}} transition={{duration:4,repeat:Infinity}}><Braces/><small>React</small></motion.div>
  <motion.div className="tech-float mongo-float" animate={{y:[0,9,0]}} transition={{duration:5,repeat:Infinity}}><Database/><small>MongoDB</small></motion.div>
  <motion.div className="tech-float node-float" animate={{y:[0,-8,0]}} transition={{duration:4.6,repeat:Infinity}}><Cpu/><small>Node.js</small></motion.div>
  <motion.div className="code-panel" animate={{y:[0,-7,0],rotate:[3,2,3]}} transition={{duration:6,repeat:Infinity}}><div className="code-head"><span/><span/><span/><small>developer.js</small></div><pre><i>const</i> developer = {'{'}{ '\n' }  name: <b>"SEKH SAHIL"</b>,{ '\n' }  role: <b>"MERN Developer"</b>,{ '\n' }  stack: [<b>"React"</b>,{ '\n' }    <b>"Node.js"</b>, <b>"MongoDB"</b>],{ '\n' }  passion: <b>"Build & Innovate"</b>{ '\n'}{'}'};{ '\n'}<i>console</i>.log(<b>"Dream Big."</b>);</pre></motion.div>
 </div>
 <div className="hero-bottom"><button className="scroll-cue" onClick={()=>scroll('about')}><span><ArrowDown size={15}/></span> SCROLL DOWN</button><div className="hero-stats"><div><b>07</b><small>PROJECTS</small></div><div><b>{profile.cgpa}</b><small>CGPA</small></div><div><b>∞</b><small>DEDICATION</small></div></div><div className="motto">CODE <i/> INNOVATE <i/> BUILD</div></div>
 <motion.button className="brus-fab" onClick={()=>window.dispatchEvent(new Event('brus:open'))} whileHover={{scale:1.04}}><span className="fab-dot"/><Bot size={21}/> Ask Brus AI</motion.button>
 </section>
}

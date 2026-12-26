import { motion } from 'framer-motion';
import { ArrowUpRight, Github, ExternalLink } from 'lucide-react';
export default function ProjectCard({ project, index }) {
 const n=String(index+1).padStart(2,'0');
 return <motion.article className={`project-card${project.featured?' project-card-featured':''}${project.featured==='primary'?' project-card-primary':''}`} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{delay:Math.min(index*.05,.3),duration:.5}}>
  <div className="project-preview"><img src={project.image || '/images/projects/ideanest.svg'} alt={`${project.name} project visual`} loading="lazy"/></div>
  <div className="project-content"><div className="project-top"><span className="project-index">{n}{project.mini?' · MINI':''}</span><ArrowUpRight size={21}/></div><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
  {project.technologies?.length>0&&<div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>}
  {(project.liveUrl||project.githubUrl)&&<div className="project-links">{project.liveUrl&&<a href={project.liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live project</a>}{project.githubUrl&&<a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>}</div>}</div>
 </motion.article>;
}

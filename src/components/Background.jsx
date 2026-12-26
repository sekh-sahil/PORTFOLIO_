import { motion } from 'framer-motion';

export default function Background(){
  return <div className="scene" aria-hidden="true">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <div className="stars">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*61)%92}%`,animationDelay:`${(i%8)*-.7}s`}}/>)}</div>
    <svg className="wave-svg" viewBox="0 0 1440 330" preserveAspectRatio="none">
      <path className="wave wave-a" d="M0 180 C220 90 350 260 570 170 S930 75 1120 160 S1320 220 1440 130 L1440 330 L0 330Z"/>
      <path className="wave wave-b" d="M0 220 C180 130 370 290 590 210 S900 130 1100 210 S1320 270 1440 190 L1440 330 L0 330Z"/>
      <path className="wave wave-c" d="M0 260 C240 190 390 310 650 245 S990 190 1180 250 S1360 290 1440 250 L1440 330 L0 330Z"/>
    </svg>
  </div>
}

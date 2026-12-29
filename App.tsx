import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Menu, X, Mail, Instagram, Github, Linkedin, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const photos = {
  hero: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=88',
  about: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1300&q=88',
  office: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=88',
  internship: ['https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85'],
  school: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',
  university: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=88',
  skills: ['https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1543286386-713cada4adbd?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=900&q=85','https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85'],
  brand: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=88'
};

function Tower() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (group.current) group.current.rotation.y += delta * 0.32; });
  return <group ref={group} position={[0,-0.75,0]}>
    <mesh position={[0,0.04,0]}><cylinderGeometry args={[0.13,0.19,0.12,8]}/><meshStandardMaterial color="#d8dde1" metalness={0.75} roughness={0.25}/></mesh>
    {[0,1,2,3,4,5,6].map((i)=><mesh key={i} position={[0,0.22+i*0.17,0]}><cylinderGeometry args={[0.105-i*0.012,0.15-i*0.013,0.22,8]}/><meshStandardMaterial color={i%2?'#f5f6f7':'#c8cdd1'} metalness={0.65} roughness={0.28}/></mesh>)}
    <mesh position={[0,1.52,0]}><coneGeometry args={[0.018,0.72,6]}/><meshStandardMaterial color="#c7ccd1" metalness={0.8} roughness={0.2}/></mesh>
  </group>;
}
function MiniBurj({ onClick }: {onClick:()=>void}) {
  return <button className="burj-button" onClick={onClick} aria-label="Open Shree Gor contact card"><span className="burj-tip">A little surprise — connect with me.</span><Canvas camera={{position:[3,2.2,4],fov:34}} dpr={[1,1.5]}><ambientLight intensity={1.5}/><directionalLight position={[3,5,4]} intensity={2}/><Tower/></Canvas></button>;
}

const nav = ['Home','About','Experience','Internships','Education','Skills','Contact'];
const skills = [
  ['Artificial Intelligence','Exploring intelligent systems and emerging AI concepts.','BrainCircuit'],['Data Science','Working with data to uncover patterns and insights.','ChartNoAxesCombined'],['Data Analysis','Turning information into clear, useful observations.','ChartLine'],['Programming','Building logic through code and experimentation.','Code2'],['Data Management','Understanding structured information and databases.','Database'],['Problem Solving','Approaching challenges with curiosity and method.','Lightbulb']
];

export default function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [contactOpen,setContactOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      gsap.from('.hero-copy > *',{y:34,opacity:0,duration:1,stagger:.13,ease:'power3.out',delay:.15});
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el)=>gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 84%',once:true}}));
      gsap.utils.toArray<HTMLElement>('.stagger-grid').forEach((el)=>gsap.fromTo(el.children,{y:28,opacity:0},{y:0,opacity:1,duration:.75,stagger:.12,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 82%',once:true}}));
      gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((el)=>gsap.to(el,{yPercent:-7,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}}));
    },root);
    return ()=>ctx.revert();
  },[]);
  const scrollTo=(id:string)=>{document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'});setMenuOpen(false);};
  useEffect(()=>{document.body.style.overflow=contactOpen?'hidden':'';return()=>{document.body.style.overflow='';};},[contactOpen]);
  return <div ref={root}>
    <header className="topbar"><a className="wordmark" href="#home" onClick={e=>{e.preventDefault();scrollTo('Home')}}>SHREE GOR<span>®</span></a><nav className={menuOpen?'nav-links open':'nav-links'}>{nav.map(n=><button key={n} onClick={()=>scrollTo(n)}>{n}</button>)}</nav><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button></header>

    <main>
      <section className="hero section-wrap" id="home"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot"/> AI & DATA SCIENCE · PERSONAL PORTFOLIO</p><h1>Hello, I'm<br/><span>Shree Gor.</span></h1><p className="hero-sub">Exploring the future of Artificial Intelligence and Data Science.</p><p className="body-copy">An ambitious technology enthusiast with professional data-entry experience, internship exposure and a passion for continuous learning.</p><div className="hero-actions"><button className="button-dark" onClick={()=>scrollTo('About')}>Discover my journey <ArrowUpRight size={17}/></button><button className="button-light" onClick={()=>scrollTo('Contact')}>Contact me</button></div><div className="hero-foot"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></div></div><div className="hero-visual"><img src={photos.hero} alt="Modern technology workspace with digital components"/><div className="image-note"><span>01 / 07</span><span>Curiosity in motion</span></div><div className="hero-stamp">AI<br/><span>&</span><br/>DS</div></div></section>

      <section className="section section-wrap" id="about"><div className="section-kicker reveal"><span>01</span><span>THE PERSON BEHIND THE PROFILE</span></div><div className="about-grid"><div className="about-photo reveal"><img className="parallax-image" src={photos.about} alt="Clean professional workspace with laptop and code"/><span className="photo-caption">Learning. Building. Evolving.</span></div><div className="about-copy reveal"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Behind the<br/><em>journey.</em></h2><p>I'm Shree Gor, currently pursuing B.Tech in Artificial Intelligence and Data Science.</p><p>My journey includes six months of data-entry experience at Apple and three internships across different companies.</p><p>I believe in professional development, continuous learning and exploring how technology can make a difference in the world.</p><div className="about-signature">Shree Gor <span>— Always learning</span></div></div></div></section>

      <section className="section section-wrap" id="experience"><div className="section-kicker reveal"><span>02</span><span>PROFESSIONAL EXPERIENCE</span></div><div className="experience-heading reveal"><h2>Experience beyond<br/><em>the classroom.</em></h2><p>Learning the value of precision, responsibility and collaboration in a professional environment.</p></div><div className="experience-card reveal"><div className="experience-image"><img src={photos.office} alt="Bright contemporary professional office"/></div><div className="experience-detail"><div className="timeline-mark"><span/></div><p className="eyebrow">PROFESSIONAL EXPERIENCE · 01</p><h3>Apple</h3><div className="role-line"><strong>Data Entry</strong><span>6 Months</span></div><p>Developed professional workplace experience through data-entry responsibilities, focusing on accuracy, organisation and attention to detail.</p><span className="experience-index">01 — EXPERIENCE</span></div></div></section>

      <section className="section section-wrap" id="internships"><div className="section-kicker reveal"><span>03</span><span>LEARNING THROUGH EXPERIENCE</span></div><div className="experience-heading reveal"><h2>Three chapters of<br/><em>growth.</em></h2><p>Internship details can be added as the company, role and duration are confirmed.</p></div><div className="internship-grid stagger-grid">{photos.internship.map((src,i)=><article className="internship-card" key={src}><div className="card-image"><img src={src} alt={`Professional collaborative workplace for internship ${i+1}`}/><span>0{i+1}</span></div><div className="internship-info"><p className="eyebrow">INTERNSHIP 0{i+1}</p><h3>Company name to be added</h3><p>Role and duration to be confirmed.</p><span className="text-link">Details coming soon <ArrowUpRight size={15}/></span></div></article>)}</div></section>

      <section className="section section-wrap" id="education"><div className="section-kicker reveal"><span>04</span><span>ACADEMIC FOUNDATIONS</span></div><div className="experience-heading reveal"><h2>Where my journey<br/><em>began.</em></h2><p>A foundation built through curiosity, consistency and the habit of asking better questions.</p></div><div className="school-grid stagger-grid"><article className="school-card"><img src={photos.school} alt="Bright school classroom and learning environment"/><div className="school-content"><span>2023</span><h3>Class 10</h3><p>England High School</p></div></article><article className="school-card"><img src={photos.school} alt="Academic learning environment"/><div className="school-content"><span>2025</span><h3>Class 12</h3><p>England High School</p></div></article></div><div className="university-card reveal"><div className="university-image"><img src={photos.university} alt="Historic university campus architecture"/></div><div className="university-content"><p className="eyebrow">HIGHER EDUCATION · 2026—2030</p><h3>Building tomorrow's<br/><em>knowledge.</em></h3><p className="degree">B.Tech in Artificial Intelligence & Data Science</p><p className="institution">University: <strong>University of Oxford — confirm before publishing</strong></p><p>Currently exploring artificial intelligence, data science, analytical thinking and emerging technologies.</p></div></div></section>

      <section className="section section-wrap" id="skills"><div className="section-kicker reveal"><span>05</span><span>AREAS OF INTEREST</span></div><div className="experience-heading reveal"><h2>Curious by nature.<br/><em>Technical by choice.</em></h2><p>Six areas I'm interested in exploring, practising and developing over time.</p></div><div className="skills-grid stagger-grid">{skills.map((s,i)=><article className="skill-card" key={s[0]}><div className="skill-image"><img src={photos.skills[i]} alt={`${s[0]} visual`} loading="lazy"/><span>0{i+1}</span></div><div className="skill-copy"><h3>{s[0]}</h3><p>{s[1]}</p><ArrowUpRight size={17}/></div></article>)}</div></section>

      <section className="brand-section" id="brand"><img className="brand-bg parallax-image" src={photos.brand} alt="Atmospheric futuristic city architecture at dusk"/><div className="brand-overlay"/><div className="brand-content section-wrap reveal"><p className="eyebrow">A PERSONAL PHILOSOPHY</p><h2>Driven by curiosity.<br/><em>Inspired by innovation.</em></h2><p>My goal is to keep learning, gain meaningful experience and contribute to the world of technology.</p><span className="brand-sign">SHREE GOR <Sparkles size={17}/></span></div></section>

      <section className="section section-wrap contact-section" id="contact"><div className="section-kicker reveal"><span>06</span><span>START A CONVERSATION</span></div><div className="contact-layout"><div className="contact-heading reveal"><p className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</p><h2>Let's<br/><em>connect.</em></h2><p>Every great opportunity begins with a conversation. Feel free to connect with me.</p><img className="contact-photo" src={photos.brand} alt="Futuristic city architecture representing new ideas and connections" loading="lazy"/><a className="email-link" href="mailto:mrshreegor@gmail.com">mrshreegor@gmail.com <ArrowUpRight size={18}/></a></div><div className="contact-links reveal"><a href="mailto:mrshreegor@gmail.com"><span><Mail/></span><div><small>EMAIL</small><strong>mrshreegor@gmail.com</strong></div><ArrowUpRight/></a><a href="https://www.instagram.com/shreeegor/" target="_blank" rel="noreferrer"><span><Instagram/></span><div><small>INSTAGRAM</small><strong>@shreeegor</strong></div><ArrowUpRight/></a><a href="https://github.com/shreeegor" target="_blank" rel="noreferrer"><span><Github/></span><div><small>GITHUB</small><strong>@shreeegor</strong></div><ArrowUpRight/></a><div className="contact-link-disabled"><span><Linkedin/></span><div><small>LINKEDIN</small><strong>Shree Gor — B.Tech AI & DS</strong><small className="muted">Profile URL to be added</small></div></div></div></div><div className="contact-bottom"><span>SHREE GOR®</span><span>MADE WITH CURIOSITY · 2026</span><a href="#home" onClick={e=>{e.preventDefault();scrollTo('Home')}}>BACK TO TOP ↑</a></div></section>
    </main>

    <MiniBurj onClick={()=>setContactOpen(true)}/>
    {contactOpen&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setContactOpen(false)}}><div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={()=>setContactOpen(false)} aria-label="Close contact panel"><X/></button><p className="eyebrow"><span className="eyebrow-dot"/> A LITTLE SURPRISE</p><h2 id="modal-title">Every great journey<br/><em>begins with a connection.</em></h2><div className="modal-rule"/><p className="modal-name">SHREE GOR</p><p>Let's connect and create something meaningful.</p><a className="modal-email" href="mailto:mrshreegor@gmail.com"><Mail size={17}/> Email Shree <ArrowUpRight size={16}/></a><div className="modal-social"><a href="https://www.instagram.com/shreeegor/" target="_blank" rel="noreferrer"><Instagram/> Instagram</a><a href="https://github.com/shreeegor" target="_blank" rel="noreferrer"><Github/> GitHub</a><span className="modal-disabled"><Linkedin/> LinkedIn — URL pending</span></div></div></div>}
    <footer className="site-footer"><span>© 2026 SHREE GOR</span><span>AI & DATA SCIENCE</span><span>DESIGNED TO KEEP EVOLVING.</span></footer>
  </div>;
}

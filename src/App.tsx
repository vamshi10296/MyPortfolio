import {useState, useEffect, useRef, type ReactNode} from 'react'
import {Menu, X, Github, Linkedin, Mail, Copy, Plus, Terminal} from 'lucide-react'
import Hero from './Hero'
import CodingPractice from './CodingPractice'
import EngineeringProcess from './EngineeringProcess'
import {profile, navigation, anchor, projects, type Project, skills, story} from './data'

function Label({children}:{children:ReactNode}) {return <div className="label"><i/>{children}</div>}
function Section({id,number,title,children}:{id:string,number:string,title:string,children:ReactNode}) {
  return <section className="section wrap" id={id}><Label>{number} / {title}</Label>{children}</section>
}
function Header(){
  const [menu,setMenu]=useState(false),[active,setActive]=useState('')
  const toggle=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    function update(){let current='';for(const el of document.querySelectorAll('main section[id]')){if(el.getBoundingClientRect().top<200)current=navigation.find(n=>anchor(n)===el.id)??''}
      setActive(current);document.documentElement.style.setProperty('--progress',String(window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))}
    function close(e:KeyboardEvent){if(e.key==='Escape'&&menu){setMenu(false);toggle.current?.focus()}}
    update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('keydown',close)
    return ()=>{window.removeEventListener('scroll',update);window.removeEventListener('keydown',close)}
  },[menu])
  const item=(n:string)=><a key={n} href={'#'+anchor(n)} aria-current={active===n?'location':undefined} onClick={()=>setMenu(false)}>{n}</a>
  return <header><div className="wrap bar"><a className="wordmark" href="#top" aria-label="Vamshi Yarragorla, home"><span>Vamshi Yarragorla<span className="accent">.</span></span></a><nav className="desktop" aria-label="Main">{['Work','About','Journey','Skills','Contact'].map(item)}</nav><div className="controls"><button className="menu" aria-label={menu?'Close navigation':'All sections'} aria-expanded={menu} aria-controls="all-nav" ref={toggle} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div><nav id="all-nav" aria-label="All sections" hidden={!menu}>{navigation.map(item)}</nav></header>
}
function ProjectDetail({p}:{p:typeof projects[number]}){return <><p>{p.detail}</p><small>{p.stack}</small>{p.repo&&<a className="textlink" href={profile.github+'/'+p.repo}><Github size={15}/> View repository</a>}{p.repo === "DSA-CPP" && <a className="textlink" href="#coding-practice">Explore my coding practice</a>}{p.demo&&<a className="textlink" href={p.demo}>Open live demo</a>}</>}
const projectFilters = ['All projects', 'Python', 'React', 'JavaScript', 'MongoDB', 'C++']

function ProjectCover({project}: {project: Project}) {
  if (project.cover === 'analytics') {
    return <figure className="project-visual join-example">
      <figcaption>Notebook example · Inner join on ID</figcaption>
      <table aria-label="IDs in each table and their inner join"><tbody>
        <tr><th scope="row">Left table</th><td>1</td><td>2</td><td>3</td><td>4</td></tr>
        <tr><th scope="row">Right table</th><td>3</td><td>4</td><td>5</td><td>6</td></tr>
        <tr><th scope="row">Matching IDs</th><td>3</td><td>4</td><td colSpan={2}></td></tr>
      </tbody></table>
    </figure>
  }
  if (project.cover === 'commerce') {
    return <div className="project-visual"><img src="/images/shopmip.jpg" width="1200" height="627" alt="ShopMIP storefront preview from the repository" loading="lazy"/></div>
  }
  const agricultural = project.cover === 'crop' || project.cover === 'field'
  return <div className={'project-visual illustrated cover-' + project.cover} aria-hidden="true">
    <img src={agricultural ? '/images/crop-fields.jpg' : '/images/study-desk.jpg'} width="1250" height="625" alt="" loading="lazy"/>
    <span>{project.field}</span><strong>{project.name}</strong>
  </div>
}

function Work() {
  const [filter, setFilter] = useState('All projects')
  const matches = projects.filter(project =>
    filter === 'All projects' || project.stack.split(' · ').includes(filter)
  )
  const featured = matches.filter(project => project.cover)
  const additional = matches.filter(project => !project.cover)
  return <Section id="work" number="02" title="Selected work">
    <div className="heading-row"><h2>From ideas<br/>to <em>reality.</em></h2>
      <p>Explore what I built, the tools I used, and the decisions behind each project.</p>
    </div>
    <div className="project-filters">
      <span id="filter-label">Filter by skill</span>
      <div role="group" aria-labelledby="filter-label">{projectFilters.map(skill =>
        <button key={skill} type="button" aria-pressed={filter === skill} aria-controls="work-results" onClick={() => setFilter(skill)}>{skill}</button>
      )}</div>
      <span role="status" aria-live="polite">{matches.length} {matches.length === 1 ? 'project' : 'projects'}</span>
    </div>
    <div id="work-results">
      {featured.map(project => <article className="feature" key={project.name}>
        <ProjectCover project={project}/>
        <div className="project-story"><small>{project.status} / {project.field}</small>
          <h3>{project.name}</h3><p>{project.overview}</p>
          <details><summary>Project notes <Plus/></summary><ProjectDetail p={project}/></details>
        </div>
      </article>)}
      <div className="work-list">{additional.map(project => <details key={project.name}>
        <summary><b>{project.name}</b><span>{project.field}</span><Plus/></summary>
        <p>{project.overview}</p><ProjectDetail p={project}/>
      </details>)}</div>
    </div>
  </Section>
}
function About(){return <Section id="about" number="01" title="The person behind the code"><div className="split"><div><h2>Technology is what I explore. <em>Building is how I learn.</em></h2><p>From Telangana to Ghaziabad, curiosity about everyday software has shaped what I study and what I make.</p></div><div>{story.map(([name,body],i)=><details key={name} open={i===0}><summary><small>0{i+1}</small>{name}<Plus/></summary><p>{body}</p></details>)}</div></div></Section>}
function Education(){return <Section id="education" number="03" title="Education"><h2>My academic <em>journey.</em></h2><div className="timeline">{[
 ['2025–2029','B.Tech in Computer Science & Engineering','Second year · AI & ML','Mirai School of Technology, in collaboration with Hi-Tech Institute of Engineering & Technology, Ghaziabad. Affiliated with Dr. A.P.J. Abdul Kalam Technical University.','2025–26 · Semester 1: 7.27 SGPA · Semester 2: 7.05 SGPA'],
 ['2023–2025','Narayana Junior College','Intermediate · MPC','Mathematics, Physics, and Chemistry in Peddamberpet, Hyderabad. Telangana State Board of Intermediate Education.','Intermediate · 974/1000 (97.4%)'],
 ['2023','Z.P.P. High School','Secondary School Certificate','Chennaipalem, Nalgonda District. Telangana State Board of Secondary Education.','SSC · 9.0 / 10 GPA']
 ].map(([year,name,stage,body,mark])=><article key={year}><b>{year}</b><div><small>{stage}</small><h3>{name}</h3><p>{body}</p>{mark&&<strong>{mark}</strong>}</div></article>)}</div></Section>}
function Journey(){return <Section id="journey" number="04" title="Engineering journey"><h2>Good engineering starts<br/>with <em>good thinking.</em></h2><EngineeringProcess/><p className="workflow">Understand / Research / Design / Develop / Test / Improve</p><h3>Milestones along the journey</h3><p>At the India AI Impact Summit 2026, I joined technical sessions on AI, student innovation, and the future workforce. I also registered for a student pass to India Mobile Congress 2026 at Yashobhoomi, New Delhi.</p></Section>}
function Skills(){let [selected,setSelected]=useState(0);return <Section id="skills" number="05" title="Skills"><h2>From fundamentals<br/>to <em>applications.</em></h2><div className="skill-layout"><div className="skill-buttons" aria-label="Skill categories">{skills.map(([name],i)=><button key={name} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{name}</button>)}</div><article className="skill-panel" aria-live="polite"><Terminal/><h3>{skills[selected][0]}</h3><p>{skills[selected][1]}</p><small>{skills[selected][2]}</small></article></div></Section>}
function OpenSource(){return <Section id="open-source" number="06" title="Open source"><h2>Learning in the open.<br/><em>Building together.</em></h2><div className="columns">{[
 ['Sugar Labs','In progress','Exploring Sugar Desktop’s scaling and font configuration. I’m learning how to test a branch at runtime and respond to maintainer feedback.'],
 ['Wikimedia','Exploring','Reading issues in the Programs & Events Dashboard to understand how a feature request becomes a testable change.'],
 ['Zulip','Exploring','Finding my way through a larger codebase and learning the community’s issue triage and contribution workflow.']
 ].map(([name,status,body])=><article key={name}><small>{status}</small><h3>{name}</h3><p>{body}</p>{name==="Sugar Labs"&&<a className="textlink" href={profile.github+"/sugar/commit/63687b347a9263c870104b773a2431bfd4eda8ca"}>View scaling change</a>}</article>)}</div></Section>}
function Focus(){return <Section id="freelancing" number="07" title="Freelancing & direction"><div className="split"><div><h2>Beyond the <em>classroom.</em></h2><p>I’m open to freelance web projects, internships, and collaborations. I’d like to help turn a real requirement into a responsive site, a React application, or an API integration.</p><a className="btn" href="#contact">Discuss a project</a></div><div><h3>What I’m focused on right now</h3>{[
 ['Engineering fundamentals','Practicing C++, algorithms, React, and backend development, with a focus on clear code and reliable data flows.'],
 ['Intelligent applications','Exploring embeddings, retrieval, and how to ground a response in the documents behind it.'],
 ['My direction','Preparing for software engineering internships and Google Summer of Code 2027 by reading issues, testing changes, and learning from maintainers.']
 ].map(([n,b])=><details key={n}><summary>{n}<Plus/></summary><p>{b}</p></details>)}</div></div><blockquote>“I’m focused on becoming better at <em>building, thinking, and solving problems</em> every day.”</blockquote></Section>}
function Contact(){const [feedback,setFeedback]=useState('');async function copy(){try{await navigator.clipboard.writeText(profile.email);setFeedback('Email copied.')}catch{setFeedback('Select the email address above to copy it.')}}return <Section id="contact" number="08" title="Contact"><h2>Something meaningful starts<br/>with a <em>conversation.</em></h2><p>If you have an internship opening, a project idea, or an open-source issue to explore together, I’d love to hear from you.</p><div className="actions"><a className="btn primary" href={'mailto:'+profile.email}><Mail size={18}/>{profile.email}</a><button className="btn" onClick={copy}><Copy size={17}/>Copy email</button></div><span role="status">{feedback}</span><div className="social"><a href={profile.github}><Github/>GitHub</a><a href={profile.linkedin}><Linkedin/>LinkedIn</a></div></Section>}
export default function App(){useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}));document.querySelectorAll('.section h2').forEach(el=>observer.observe(el));return ()=>observer.disconnect()},[]);return <><a className="skip" href="#work">Skip to work</a><div id="top"/><Header/><main><Hero/><About/><Work/><Education/><Journey/><Skills/><CodingPractice/><OpenSource/><Focus/><Contact/></main><footer className="wrap"><a className="wordmark" href="#top">Vamshi Yarragorla.</a><p>Always learning. Always building.<br/>© {new Date().getFullYear()} · Designed &amp; developed by Vamshi Yarragorla.</p><a href="#top">Back to top</a></footer></>}

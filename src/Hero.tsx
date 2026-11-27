import { MapPin } from 'lucide-react'
import Portrait from './Portrait'

function OrbitDrawing() {
  return <svg className="orbits" viewBox="0 0 660 660" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth=".75" transform="translate(330 330) rotate(-29)">
      {Array.from({length: 31}, (_, index) => (
        <ellipse key={index} rx={130 + index * 5.25} ry={265 - index * 3.25} transform={'rotate(' + index * 1.9 + ')'}/>
      ))}
    </g>
  </svg>
}

export default function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-stage wrap">
      <div className="coordinates"><span className="avail"><b/>Open to internships &amp; collaborations</span><span><MapPin size={13}/> Ghaziabad, India</span></div>
      <div className="hero-art">
        <OrbitDrawing/>
        <Portrait/>
      </div>
      <div className="intro">
        <div className="hero-role"><i/>Computer Science Student</div>
        <h1 id="hero-title"><span>Vamshi</span> <em>Yarragorla<span className="period">.</span></em></h1>
        <p className="hero-statement">Curious by nature. Building with purpose.</p>
        <p className="hero-summary">I study AI and machine learning, build web applications, and learn by tracing how things work.</p>
        <div className="actions"><a className="btn primary" href="#work">Explore my work</a><a className="underlink" href="#contact">Let’s connect</a></div>
      </div>
      <div className="hero-foot"><a href="#about"><span className="scroll-track"/>Scroll to explore</a><span className="degree">B.Tech / AI &amp; ML · 2025–29</span></div>
    </div>
  </section>
}

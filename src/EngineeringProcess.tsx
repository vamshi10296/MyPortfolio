import { useState } from 'react'
const steps = [
  { title:'Understand', question:'What needs to work?', note:'I trace a small example, break the problem into parts, and decide what a useful result looks like.' },
  { title:'Experiment', question:'Which assumption can I test?', note:'I write a small test, change one assumption, and use the result to narrow down the problem.' },
  { title:'Build', question:'Does it work end to end?', note:'I connect the interface, API, and database, then test the full workflow and improve what feels fragile.' }
]
export default function EngineeringProcess() {
  const [index, setIndex] = useState(0)
  const step = steps[index]
  return <div className="process">
    <div className="process-choices" aria-label="Engineering disciplines">{steps.map((item, i) =>
      <button key={item.title} aria-pressed={i === index} aria-controls="process-note" onClick={() => setIndex(i)}>
        <small>0{i+1}</small> {item.title}
      </button>
    )}</div>
    <article id="process-note" aria-live="polite"><span className="process-index" aria-hidden="true">0{index+1}</span>
      <div key={step.title}><h3>{step.question}</h3><p>{step.note}</p></div>
    </article>
  </div>
}

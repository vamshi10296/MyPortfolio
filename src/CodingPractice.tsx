import { useState } from 'react'
import { codingProfiles, profile } from './data'

const values = [3, 8, 13, 21, 34, 55, 72, 89]

function traceSearch(target: number) {
  const steps = []
  let low = 0
  let high = values.length - 1
  while (low <= high) {
    const middle = Math.floor((low + high) / 2)
    const value = values[middle]
    let note = `Found ${target} at index ${middle}.`
    if (value < target) note = `${value} is smaller than ${target}. Continue to the right.`
    if (value > target) note = `${value} is larger than ${target}. Continue to the left.`
    steps.push({ low, high, middle, note })
    if (value === target) return steps
    if (value < target) low = middle + 1
    else high = middle - 1
  }
  steps.push({ low, high, middle: -1, note: `The range is empty. ${target} does not appear in the array.` })
  return steps
}

export default function CodingPractice() {
  const [target, setTarget] = useState(72)
  const [index, setIndex] = useState(0)
  const trace = traceSearch(target)
  const step = trace[index]
  return <section className="section wrap" id="coding-practice" aria-labelledby="practice-heading">
    <div className="label"><i/>Coding practice / C++</div>
    <div className="practice-grid">
      <div>
        <h2 id="practice-heading">How I solve <em>problems.</em></h2>
        <p>I practice data structures and algorithms in C++. I trace the steps on a small input, then compare how much time and memory each approach takes.</p>
        <div className="judge-links" aria-label="Coding profiles">
          {codingProfiles.map(([name, handle, url]) => <a href={url} key={name}><strong>{name}</strong><span>{handle}</span></a>)}
        </div>
        <a className="textlink" href={profile.github + '/DSA-CPP'}>Read my C++ solutions on GitHub</a>
      </div>
      <div className="search-demo">
        <small>Interactive walkthrough</small>
        <h3>Trace a binary search.</h3>
        <p>The array is sorted. Each comparison rules out half of the remaining candidates.</p>
        <label className="search-target">Target number
          <select value={target} onChange={event => { setTarget(Number(event.target.value)); setIndex(0) }}>
            {[3, 21, 42, 72, 89].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <ol className="search-array" aria-label="Search array">
          {values.map((value, cell) => <li key={value} className={cell === step.middle ? 'midpoint' : cell < step.low || cell > step.high ? 'discarded' : ''} aria-label={`Index ${cell}, value ${value}${cell === step.middle ? ', checking now' : ''}`}>{value}</li>)}
        </ol>
        <div className="search-readout" aria-live="polite" aria-atomic="true">
          <small>Step {index + 1} of {trace.length}</small><p>{step.note}</p>
        </div>
        <div className="search-controls">
          <button className="btn" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
          {index < trace.length - 1
            ? <button className="btn primary" onClick={() => setIndex(index + 1)}>Next step</button>
            : <button className="btn primary" onClick={() => setIndex(0)}>Replay</button>}
        </div>
      </div>
    </div>
  </section>
}

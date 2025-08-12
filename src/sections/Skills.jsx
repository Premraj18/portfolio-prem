import data from '../utils/data'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="h2 mb-6">Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Languages</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.languages.map(s => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Web</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.web.map(s => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Tools</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.tools.map(s => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">CS Fundamentals</h3>
          <div className="flex flex-wrap gap-2">
            {data.skills.cs.map(s => <span key={s} className="badge">{s}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
